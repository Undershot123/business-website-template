// Project-specific config for the portable theme dev-tools (see theme-tools.js).
// To reuse the tool in another project, copy theme-tools.js and swap this file.

// Build a scheme: the base tokens, plus derived "chrome" tokens that turn the
// navbar + footer into a SOLID bar of the scheme's accent with light text.
// Drop the chrome lines to keep the chrome light instead.
const scheme = (name, swatch, base) => ({
  name,
  swatch,
  vars: {
    ...base,
    '--chrome-bg': base['--accent'],
    '--chrome-ink': base['--accent-ink'],
    '--chrome-ink-muted': base['--secondary'],
    '--chrome-border': 'rgba(255, 255, 255, 0.16)',
  },
});

export const themePresets = {
  storageKey: 'dev-theme',

  // Font options. `stack` sets the CSS variable; `web` (optional) is the Google
  // Fonts family spec the wrapper loads (dev-only). Display → --font-serif,
  // Body → --font-sans.
  fonts: {
    display: [
      { label: 'Georgia (default)', stack: 'Georgia, "Times New Roman", serif' },
      { label: 'Playfair Display', stack: '"Playfair Display", Georgia, serif', web: 'Playfair+Display:ital@0;1' },
      { label: 'Lora', stack: 'Lora, Georgia, serif', web: 'Lora:ital@0;1' },
      { label: 'Space Grotesk', stack: '"Space Grotesk", system-ui, sans-serif', web: 'Space+Grotesk:wght@400;500;700' },
      { label: 'Times New Roman', stack: '"Times New Roman", Times, serif' },
    ],
    body: [
      { label: 'Arial (default)', stack: 'Arial, Helvetica, sans-serif' },
      { label: 'Inter', stack: 'Inter, system-ui, sans-serif', web: 'Inter:wght@400;500;700' },
      { label: 'Work Sans', stack: '"Work Sans", system-ui, sans-serif', web: 'Work+Sans:wght@400;500;700' },
      { label: 'Georgia', stack: 'Georgia, serif' },
      { label: 'Verdana', stack: 'Verdana, Geneva, sans-serif' },
    ],
  },

  // Each scheme fully remaps the semantic tokens so it reads coherently whatever
  // the OS light/dark setting is; `scheme()` adds the colored-navbar chrome.
  schemes: [
    scheme('Navy & Cream (default)', { accent: '#1f2a44', bg: '#f4f1e8' }, {
      '--bg': '#f4f1e8', '--surface': '#fbf9f2', '--surface-raised': '#ffffff',
      '--ink': '#1a2233', '--ink-muted': '#55607a',
      '--accent': '#1f2a44', '--accent-hover': '#2c3a5c', '--accent-ink': '#f4f1e8',
      '--secondary': '#c4ccdb', '--border': '#dcd6c8', '--rule': '#cfc9ba',
      '--brand-primary': '#1f2a44', '--selection-bg': '#d6dce8', '--selection-ink': '#1a2233',
    }),
    scheme('Burgundy & Cream', { accent: '#6b2737', bg: '#f5f1e8' }, {
      '--bg': '#f5f1e8', '--surface': '#fcf9f2', '--surface-raised': '#ffffff',
      '--ink': '#241a1c', '--ink-muted': '#6d5b56',
      '--accent': '#6b2737', '--accent-hover': '#83323f', '--accent-ink': '#f5f1e8',
      '--secondary': '#d8c3c6', '--border': '#e2d7cf', '--rule': '#d6c8bf',
      '--brand-primary': '#6b2737', '--selection-bg': '#ecd8d6', '--selection-ink': '#241a1c',
    }),
    scheme('Olive Green', { accent: '#556b2f', bg: '#f4f2e8' }, {
      '--bg': '#f4f2e8', '--surface': '#fbfaf3', '--surface-raised': '#ffffff',
      '--ink': '#26281f', '--ink-muted': '#5f6350',
      '--accent': '#556b2f', '--accent-hover': '#435624', '--accent-ink': '#f4f2e8',
      '--secondary': '#cdd3b4', '--border': '#d9dbc6', '--rule': '#c9ccb2',
      '--brand-primary': '#3f4d24', '--selection-bg': '#dfe3c8', '--selection-ink': '#26281f',
    }),
    scheme('Sage / Light Green', { accent: '#5f7a54', bg: '#f3f5ef' }, {
      '--bg': '#f3f5ef', '--surface': '#fbfcf8', '--surface-raised': '#ffffff',
      '--ink': '#1f2a22', '--ink-muted': '#566056',
      '--accent': '#5f7a54', '--accent-hover': '#4c6344', '--accent-ink': '#f3f5ef',
      '--secondary': '#cbd8c1', '--border': '#d7ddce', '--rule': '#c6cfbb',
      '--brand-primary': '#3f5238', '--selection-bg': '#dbe6d2', '--selection-ink': '#1f2a22',
    }),
    scheme('Charcoal & Brass', { accent: '#8a6d34', bg: '#f5f3ee' }, {
      '--bg': '#f5f3ee', '--surface': '#fcfbf7', '--surface-raised': '#ffffff',
      '--ink': '#232323', '--ink-muted': '#5c574e',
      '--accent': '#8a6d34', '--accent-hover': '#a1823f', '--accent-ink': '#f7f4ec',
      '--secondary': '#dccda2', '--border': '#ddd6c6', '--rule': '#cfc6b0',
      '--brand-primary': '#2b2620', '--selection-bg': '#e7dcc2', '--selection-ink': '#232323',
    }),
    scheme('Deep Teal & Stone', { accent: '#1f5c54', bg: '#eef1ef' }, {
      '--bg': '#eef1ef', '--surface': '#f9fbfa', '--surface-raised': '#ffffff',
      '--ink': '#17211f', '--ink-muted': '#4e5a57',
      '--accent': '#1f5c54', '--accent-hover': '#2a7268', '--accent-ink': '#eef1ef',
      '--secondary': '#bcd6d0', '--border': '#d3dad7', '--rule': '#c2ccc8',
      '--brand-primary': '#173f39', '--selection-bg': '#cfe1dc', '--selection-ink': '#17211f',
    }),
    scheme('Plum & Blush', { accent: '#6d2c4f', bg: '#f6eef1' }, {
      '--bg': '#f6eef1', '--surface': '#fdf8fa', '--surface-raised': '#ffffff',
      '--ink': '#2a1c26', '--ink-muted': '#6a5560',
      '--accent': '#6d2c4f', '--accent-hover': '#843962', '--accent-ink': '#f6eef1',
      '--secondary': '#dcc3cf', '--border': '#e4d3db', '--rule': '#d8c3ce',
      '--brand-primary': '#4d1f38', '--selection-bg': '#ecd6e0', '--selection-ink': '#2a1c26',
    }),
  ],
};
