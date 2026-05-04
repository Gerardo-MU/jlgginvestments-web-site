/**
 * Archivo: src/app/[lang]/layout.tsx
 * Descripción: Layout principal que incluye la 
 * barra de navegación y maneja la carga del diccionario según 
 * el idioma seleccionado.
 * Autor: Gerardo Martínez
 * Fecha: 2 de marzo de 2026
*/

//Se importan los estilos globales para la aplicación,
// asegurando que estén disponibles en todas las páginas y componentes.
import "@/app/globals.css"; 

//Se importan los componentes y funciones necesarias para el layout,
// incluyendo la barra de navegación y la función para obtener el diccionario de traducción.
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDictionary } from "@/lib/get-dictionary";

//Tipografía importada desde Google Fonts para el proyecto,
// con configuración para optimización de carga y uso en CSS.
import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";

// Tipografía Inter (Cuerpo)
const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter", // Definimos su variable CSS
  display: "swap",
});
// Tipografía Montserrat (Títulos)
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat", // Definimos su variable CSS
  display: "swap",
});

// Establece los metadatos para la página, 
// incluyendo el título y la descripción
export const metadata: Metadata = {
  title: "JLGG Investments",
  description: "Calidad premium",
  icons: {
    icon: "/image/brand/jicon.ico", // o favicon.ico
    apple: "/image/brand/jicon.ico", // Icono para iPhone/iPad
  },
};

// Define los idiomas válidos para el layout
export async function generateStaticParams() {
  return [{ lang: "es" }, { lang: "en" }];
}

//Define el tipo de props para el layout, 
// incluyendo la promesa para 'params'
export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}){
  
  const { lang } = await params;
  const validLang = lang as "es" | "en"; 
  const dict = await getDictionary(validLang);
  {/*Página principal*/}
  return (
    <html lang={lang}>
      <body className={`${inter.variable} ${montserrat.variable} font-sans antialiased`}>

        {/* Barra de navegación*/}
        <Navbar lang={validLang} dict={dict} />

        {/* Contenido de la página */}
        {children}

        {/* Pie de página */}
        <Footer lang={validLang} dict={dict} />
      </body>
    </html>
  );
}