/**
 * DSAN · ARPE — Tailwind CSS Preset Oficial
 * Importe este preset no tailwind.config.(js|ts) do GeoSAN, InspeSAN, Indicadores e Hub DSAN.
 */

/** @type {import('tailwindcss').Config} */
const dsanTailwindPreset = {
  theme: {
    extend: {
      colors: {
        dsan: {
          navy: {
            950: 'var(--dsan-navy-950, #0B1E33)',
            900: 'var(--dsan-navy-900, #0F2942)',
            800: 'var(--dsan-navy-800, #12385B)',
          },
          brand: {
            deep: 'var(--dsan-brand-deep, #144D80)',
            DEFAULT: 'var(--dsan-brand, #1D6FB8)',
            hover: 'var(--dsan-brand-hover, #175A96)',
            active: 'var(--dsan-brand-active, #124675)',
            soft: 'var(--dsan-brand-soft, #EFF6FC)',
            muted: 'var(--dsan-brand-muted, #DCEBFA)',
            border: 'var(--dsan-brand-border, #93C5FD)',
          },
          bg: 'var(--dsan-bg, #F8FAFC)',
          surface: {
            DEFAULT: 'var(--dsan-surface, #FFFFFF)',
            muted: 'var(--dsan-surface-muted, #F1F5F9)',
            subtle: 'var(--dsan-surface-subtle, #E2E8F0)',
          },
          border: {
            DEFAULT: 'var(--dsan-border, #E2E8F0)',
            strong: 'var(--dsan-border-strong, #CBD5E1)',
          },
          text: {
            DEFAULT: 'var(--dsan-text, #0F172A)',
            secondary: 'var(--dsan-text-secondary, #475569)',
            muted: 'var(--dsan-text-muted, #64748B)',
          },
          saa: {
            DEFAULT: 'var(--dsan-saa, #1D6FB8)',
            soft: 'var(--dsan-saa-soft, #EBF5FF)',
            border: 'var(--dsan-saa-border, #93C5FD)',
          },
          ses: {
            DEFAULT: 'var(--dsan-ses, #795548)',
            soft: 'var(--dsan-ses-bg, #F6F1EE)',
            border: 'var(--dsan-ses-border, #D7CCC8)',
          },
          operator: {
            aqua: 'var(--dsan-op-aqua, #0D9488)',
            vita: 'var(--dsan-op-vita, #4F46E5)',
            compesa: 'var(--dsan-op-compesa, #0369A1)',
            rural: 'var(--dsan-op-rural, #3F6212)',
          },
          status: {
            ok: 'var(--dsan-status-ok, #15803D)',
            'ok-bg': 'var(--dsan-status-ok-bg, #F0FDF4)',
            warn: 'var(--dsan-status-warn, #B45309)',
            'warn-bg': 'var(--dsan-status-warn-bg, #FFFBEB)',
            danger: 'var(--dsan-status-danger, #DC2626)',
            'danger-bg': 'var(--dsan-status-danger-bg, #FEF2F2)',
            pending: 'var(--dsan-status-pending, #475569)',
            'pending-bg': 'var(--dsan-status-pending-bg, #F1F5F9)',
          },
        },
      },
      fontFamily: {
        sans: ['var(--dsan-font-sans)', 'Geist', 'Inter', 'Segoe UI', 'sans-serif'],
        mono: ['var(--dsan-font-mono)', 'Geist Mono', 'JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        xs: 'var(--dsan-radius-xs, 0.375rem)',
        sm: 'var(--dsan-radius-sm, 0.5rem)',
        md: 'var(--dsan-radius-md, 0.75rem)',
        lg: 'var(--dsan-radius-lg, 1rem)',
      },
      boxShadow: {
        'dsan-xs': 'var(--dsan-shadow-xs)',
        'dsan-sm': 'var(--dsan-shadow-sm)',
        'dsan-md': 'var(--dsan-shadow-md)',
      },
    },
  },
};

module.exports = dsanTailwindPreset;
