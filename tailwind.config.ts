import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        //'heading' para títulos (h1, h2, h3)
        heading: ["var(--font-montserrat)", "sans-serif"],
        
        //'body' para párrafos y UI
        body: ["var(--font-inter)", "sans-serif"],
        
        //Fuente para precios o detalles
        mono: ["var(--font-roboto-mono)", "monospace"], 
      },
      colors: {
        primary: {
          DEFAULT: "#20405c", // Azul intenso (carnicería premium)
          light: "#5584a1",   // Un azul más brillante para hovers
          dark: "#182f43",    // Un azul casi negro para fondos oscuros
        },
        secondary: {
          DEFAULT: "#1f2937", // Gris oscuro para textos principales
          light: "#4b5563",   // Gris medio para textos secundarios
        },
        accent: {
          DEFAULT: "#fbbf24", // Dorado/Ambar para detalles de "calidad"
        },
        surface: {
          DEFAULT: "#ffffff", // Fondo blanco
          off: "#e8e8e8",     // Fondo gris muy claro para secciones alternas
          dark: "#101828",
        },
        text: {
          main: "#111827",     // Negro suave (casi negro) para títulos y lectura principal
          dim: "#6b7280",      // Gris medio para subtítulos o textos menos importantes
          inverted: "#ffffff", // Blanco para texto sobre fondos oscuros (rojos/negros)
          brand: "#182f43",    // El mismo rojo, pero semánticamente para texto destacado
        }
      },
    },
  },
  plugins: [],
};
export default config;