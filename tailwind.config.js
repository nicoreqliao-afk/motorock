/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./public/**/*.{html,js}'],
  theme: {
    extend: {
      // ── Paleta (primitivos) — fuente: logo MotoRock + landing premium ──
      colors: {
        white:   '#ffffff',
        mist:    '#f2f2f2',   // gris muy claro (bandas)
        cloud:   '#f7f8f9',   // gris casi blanco (hovers/inputs)
        line:    '#e6e7e9',   // hairlines
        ink:     '#1a1a1a',   // texto/títulos
        carbon:  '#333333',   // texto cuerpo
        slate:   '#666666',   // texto secundario
        mute:    '#999999',   // texto sutil
        blue:        '#0066b1', // azul de marca (logo)
        'blue-bright':'#1c69d4', // hover / interacción
        'blue-deep':  '#004f8a', // profundidad
        footer:    '#1f1f1f',
        'footer-2':'#262729',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { shell: '1200px' },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(.16,1,.3,1)',
      },
    },
  },
  plugins: [],
};
