/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // VS Code-inspired dark theme colors
        primary: "#0a0a0a",           // Main background
        surface: "#1a1a1a",            // Secondary background (editor)
        elevated: "#252526",           // Tertiary background (sidebar)
        border: "#3c3c3c",             // Borders & separators
        "text-primary": "#d4d4d4",     // Main text
        "text-muted": "#9aa2b9",       // Secondary text
        "text-hint": "#6a6d83",           // Hint text
        "text-inverse": "#ffffff",     // Text on colored backgrounds
        "accent-blue": "#4ec9b0",      // VS Code teal blue
        "accent-teal": "#00d9ff",      // Teal
        "accent-purple": "#c586bf",    // VS Code purple
        "accent-pink": "#d69d85",      // VS Code pink
        "accent-green": "#00d652",     // Green
        "accent-yellow": "#dcdcaa",    // VS Code yellow
        "accent-gold": "#ffd700",      // Gold
        "accent-orange": "#ff8c00",    // Orange
        "accent-red": "#f14c4c",       // VS Code red
      },
      fontFamily: {
        mono: ["'Fira Code'", "monospace"],
        sans: ["'JetBrains Mono'", "monospace"],
        display: ["'Fira Code'", "monospace"],
      },
      fontSize: {
        sm: "12px",
        base: "14px",
        lg: "16px",
        xl: "18px",
        code: "13px",
      },
      borderRadius: {
        sm: "4px",
        DEFAULT: "6px",
        md: "8px",
        button: "6px",
        card: "6px",
        modal: "8px",
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(60, 60, 60, 0.5)",
        "glow-inner": "inset 0 1px 0 rgba(255, 255, 255, 0.1)",
      },
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        "3": "12px",
        "4": "16px",
      },
    },
  },
  plugins: [],
}
