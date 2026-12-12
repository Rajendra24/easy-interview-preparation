export const designTokens = {
  version: '1.1',
  palette: {
    light: {
      bg: {
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        subtle: '#EFF6FF',
      },
      text: {
        primary: '#0F172A',
        secondary: '#475569',
        muted: '#64748B',
      },
      border: {
        default: '#E2E8F0',
      },
      action: {
        primary: '#2563EB',
        primaryHover: '#1D4ED8',
        accent: '#F97316',
        accentHover: '#EA580C',
      },
      progress: {
        fill: '#14B8A6',
      },
      focus: {
        ring: '#2563EB',
      },
      semantic: {
        success: '#22C55E',
        error: '#EF4444',
        warning: '#F59E0B',
        info: '#3B82F6',
      },
    },
    dark: {
      bg: {
        canvas: '#0B1220',
        surface: '#142238',
        subtle: '#1C304C',
      },
      text: {
        primary: '#F1F5F9',
        secondary: '#CBD5E1',
        muted: '#94A3B8',
      },
      border: {
        default: '#334155',
      },
      action: {
        primary: '#60A5FA',
        primaryHover: '#3B82F6',
        accent: '#F97316',
        accentHover: '#FB923C',
      },
      progress: {
        fill: '#2DD4BF',
      },
      focus: {
        ring: '#60A5FA',
      },
      semantic: {
        success: '#22C55E',
        error: '#F87171',
        warning: '#FBBF24',
        info: '#38BDF8',
      },
    },
  },
  typography: {
    sans: 'Inter',
    mono: 'JetBrains Mono',
    scale: {
      h1: {desktop: '32px', mobile: '28px', weight: 700, lineHeight: 1.2},
      h2: {desktop: '24px', mobile: '22px', weight: 700, lineHeight: 1.25},
      h3: {desktop: '20px', mobile: '18px', weight: 600, lineHeight: 1.3},
      h4: {desktop: '18px', mobile: '17px', weight: 600, lineHeight: 1.35},
      body: {desktop: '16px', mobile: '16px', weight: 400, lineHeight: 1.6},
      small: {desktop: '14px', mobile: '14px', weight: 400, lineHeight: 1.5},
      caption: {desktop: '12px', mobile: '12px', weight: 500, lineHeight: 1.4},
      code: {desktop: '14px', mobile: '13px', weight: 400, lineHeight: 1.65},
    },
  },
  layout: {
    breakpoints: {
      mobileMax: 639,
      tabletMin: 640,
      desktopMin: 1024,
    },
    containers: {
      page: '1200px',
      reading: '800px',
      auth: '420px',
      modal: '560px',
      settings: '640px',
      sidebar: '240px',
    },
    spacingScalePx: [4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96] as const,
    radius: {
      card: '16px',
      cardCompact: '12px',
      hero: '20px',
      control: '10px',
      pill: '999px',
    },
    touchTargetMin: '44px',
  },
} as const;
