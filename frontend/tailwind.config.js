/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0B0F19",
        card: "#111827",
        primary: "#6366F1",
        accent: "#22D3EE",
        "text-primary": "#F9FAFB",
        "text-muted": "#9CA3AF",
        success: "#22C55E",
        error: "#EF4444",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-auth": "linear-gradient(135deg, #0B0F19 0%, #1a1f2e 50%, #0f172a 100%)",
        "gradient-primary": "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
      },
      boxShadow: {
        glow: "0 0 20px -5px rgba(99, 102, 241, 0.4)",
        "glow-accent": "0 0 20px -5px rgba(34, 211, 238, 0.4)",
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: "0" }, "100%": { opacity: "1" } },
        slideUp: { "0%": { opacity: "0", transform: "translateY(10px)" }, "100%": { opacity: "1", transform: "translateY(0)" } },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};
