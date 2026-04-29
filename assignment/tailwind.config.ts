import type { Config } from 'tailwindcss'

export default <Partial<Config>>{
  theme: {
    extend: {
      colors: {
        brand: '#27296b',
        'brand-deep': '#1a1d45',
        'brand-surface': '#f4f3ff',
        gold: '#ffb11b',
        'gold-deep': '#eea108',
        muted: '#666b80',
        line: 'rgba(73, 70, 131, 0.14)',
        'line-strong': 'rgba(73, 70, 131, 0.3)'
      },
      fontFamily: {
        body: ['"DM Sans"', 'sans-serif'],
        heading: ['"Merriweather Sans"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif']
      },
      boxShadow: {
        soft: '0 16px 34px rgba(24, 25, 74, 0.12)',
        strong: '0 24px 60px rgba(24, 25, 74, 0.16)'
      },
      maxWidth: {
        container: '1180px'
      }
    }
  }
}
