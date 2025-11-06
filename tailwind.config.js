/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Design colors from the onboarding screens
        primary: {
          50: "#BFDBFE",   // light blue (backgrounds, hover)
          100: "#3B82F6",  // main blue (buttons, links)
          200: "#1E40AF",  // dark blue (active, focus)
        },
        secondary: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#022D00",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
          950: "#000000",
        },

        background: {
          100: "#FFFFFF",
        },
        success: {
          100: "#51AE7E",
        },
        failure: {
          100: "#FF69B4",
        },
      },
    },
  },
  plugins: [],
}