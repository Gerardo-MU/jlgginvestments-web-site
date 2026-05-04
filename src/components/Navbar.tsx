/**

 * Archivo: src/components/Navbar.tsx
 * Descripción: Componente de barra de navegación que incluye 
 * enlaces a las páginas principales y un botón 
 * para cambiar el idioma.
 * Autor: Gerardo Martínez
 * Fecha: 2 de marzo de 2026
*/
"use client";

//Importa los hooks necesarios para manejar el estado del menú móvil y la ruta actual
import { useState } from "react";
import { usePathname } from "next/navigation";

//Importa las funciones necesarias para manejar la navegación y las imágenes,
import Link from "next/link";
import Image from "next/image";

// Aqui se define el tipo de props que recibe el componente Navbar, 
// incluyendo el diccionario para la traducción
interface NavbarProps {
  lang: "es" | "en";
  dict: {
    navbar: {
      home: string;
      products: string;
      contact: string;
      switch_label: string;
    };
    home: {
      title: string;
    }
  };
}

// Componente de barra de navegación que maneja tanto la versión de escritorio como la móvil,
// incluyendo la lógica para cambiar el idioma manteniendo la ruta actual.
export default function Navbar({ lang, dict }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  //Esta función genera la ruta redirigida al cambiar el idioma,
  // manteniendo la misma ruta pero cambiando el segmento del idioma.
  const redirectedPathName = (locale: string) => {
    if (!pathname) return "/";
    const segments = pathname.split("/");
    segments[1] = locale;
    return segments.join("/");
  };

  const toggleLang = lang === "es" ? "en" : "es";

  // Aqui se renderiza la barra de navegación, con enlaces a las páginas principales y un botón para cambiar el idioma.
  return (
    <nav className="bg-primary-dark text-text-inverted shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* LOGO / MARCA */}
          <div className="shrink-0 flex items-center">
            <Link href={`/${lang}`} className="flex items-center">
              <Image 
                className="object-contain" 
                src="/images/brand/logo.png" 
                alt="JLGG Investments Logo"
                width={50}
                height={50}
              />
            </Link>
            <div className="ml-7 flex items-baseline space-x-4 ">
              <Link 
                href={`/${lang}`}
                className="font-heading font-bold text-xl tracking-wider uppercase hover:text-gray-200 transition-colors"
              >
                {dict.home.title}
              </Link>
            </div>
          </div>        

          {/* MENÚ EN PARA PC */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link 
                href={`/${lang}`} 
                className="hover:bg-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {dict.navbar.home}
              </Link>
              
              <Link 
                href={`/${lang}/productos`} 
                className="hover:bg-primary px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                {dict.navbar.products}
              </Link>

              {/* Botón de Contacto */}
              <Link 
                href={`/${lang}/contact`} 
                className="btn btn-surface btn-sm ml-2"
              >
                {dict.navbar.contact}
              </Link>
              
              {/* Selector de Idioma */}
              <Link 
                href={redirectedPathName(toggleLang)} 
                className="btn btn-outline btn-xs ml-4"
              >
                {dict.navbar.switch_label}
              </Link>
            </div>
          </div>

          {/* BOTÓN PARA MENÚ RESPONSIVO */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-text-inverted hover:text-white hover:bg-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-text-inverted transition-colors"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Abrir menú</span>
              {!isOpen ? (
                /* Icono de Hamburguesa */
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                /* Icono de Cerrar (X) */
                <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* CONTENIDO DEL MENÚ DESPLEGABLE MÓVIL */}
      {isOpen && (
        <div className="md:hidden bg-primary-dark border-t border-primary" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            
            <Link 
              href={`/${lang}`} 
              className="block px-3 py-2 rounded-md text-base font-medium text-text-inverted hover:bg-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {dict.navbar.home}
            </Link>
            
            <Link 
              href={`/${lang}/productos`} 
              className="block px-3 py-2 rounded-md text-base font-medium text-text-inverted hover:bg-primary transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {dict.navbar.products}
            </Link>

            {/* Sección de Acciones Móviles */}
            <div className="pt-4 mt-2 border-t border-primary-light flex flex-col gap-3 pb-2">
              <Link 
                href={`/${lang}/contacto`} 
                className="btn btn-surface btn-sm w-full justify-center"
                onClick={() => setIsOpen(false)}
              >
                {dict.navbar.contact}
              </Link>
              
              <Link 
                  href={redirectedPathName(toggleLang)} 
                  className="btn btn-outline btn-sm w-full justify-center"
                  onClick={() => setIsOpen(false)}
                >
                  {dict.navbar.switch_label === "EN" ? "Switch to English" : "Cambiar a Español"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}