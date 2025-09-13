import { defineConfig, presetIcons, presetUno, presetWind } from 'unocss'

export default defineConfig({
  presets: [
    presetUno(),
    presetWind(), // 确保包含 Tailwind 的所有基础样式和颜色
    presetIcons({
      collections: {
        lucide: () => import('@iconify-json/lucide').then(i => i.default),
      },
    }),
  ],
  // 提高 CSS 优先级
  shortcuts: {
    // 确保 Button 相关类有足够优先级
    'btn-primary': 'bg-primary text-primary-foreground hover:bg-primary/90',
    'btn-secondary': 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
    'btn-destructive': 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
  },
  content: {
    filesystem: [
      'app/**/*.{vue,js,ts}',
    ],
  },
  theme: {
    colors: {
      border: 'hsl(var(--border))',
      background: 'hsl(var(--background))',
      foreground: 'hsl(var(--foreground))',
      primary: {
        DEFAULT: 'hsl(var(--primary))',
        foreground: 'hsl(var(--primary-foreground))',
      },
      secondary: {
        DEFAULT: 'hsl(var(--secondary))',
        foreground: 'hsl(var(--secondary-foreground))',
      },
      accent: {
        DEFAULT: 'hsl(var(--accent))',
        foreground: 'hsl(var(--accent-foreground))',
      },
      destructive: {
        DEFAULT: 'hsl(var(--destructive))',
        foreground: 'hsl(var(--destructive-foreground))',
      },
      muted: {
        DEFAULT: 'hsl(var(--muted))',
        foreground: 'hsl(var(--muted-foreground))',
      },
      popover: {
        DEFAULT: 'hsl(var(--popover))',
        foreground: 'hsl(var(--popover-foreground))',
      },
      input: 'hsl(var(--input))',
      ring: 'hsl(var(--ring))',
    },
  },
})
