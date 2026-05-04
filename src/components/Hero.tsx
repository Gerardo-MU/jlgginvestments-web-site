// Importa los módulos necesarios para el componente Hero, incluyendo Link e Image de Next.js
import Link from "next/link";
import Image from "next/image";

// Define el tipo de props que recibe el componente Hero, 
// incluyendo el idioma y el diccionario de traducción
interface HeroProps {
  lang: string;
  dict: any; 
}

// Define el componente Hero, que muestra una sección de bienvenida con una imagen de fondo,
// un título, un eslogan y botones de llamada a la acción para productos y contacto.
export default function Hero({ lang, dict }: HeroProps) {
  return (
    <div className="relative bg-gray-900 h-[calc(100vh-64px)] overflow-hidden">
      
      {/* 1. IMAGEN DE FONDO */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-bg.jpg"
          alt="Cortes de carne premium en mesa de madera"
          fill
          priority
          sizes="100vw"
          quality={80}
          className="object-cover opacity-60"
        />
        {/* Gradiente para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/40 to-transparent"></div>
      </div>

      {/* 2. CONTENIDO */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center items-center text-center">
        
        <div className="font-heading text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 drop-shadow-lg">
          {dict.home.subtitle}
          
        </div>

        <p className="font-body mt-4 max-w-2xl text-xl sm:text-2xl text-gray-200 mb-10 drop-shadow-md">
          {dict.home.slogan}
        </p>
        
      {/* 3. BOTONES DE LLAMADA A LA ACCIÓN */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/*Botón para productos*/}
          <Link
            href={`/${lang}/productos`}
            className="btn btn-primary"
          >
            {dict.home.hero_cta_primary}
          </Link>
          {}{/*Botón para contacto*/}
          <Link
            href={`/${lang}/contact`}
            className="btn btn-outline"
          >
            {dict.home.hero_cta_secondary}
          </Link>
        </div>
      </div>
    </div>
  );
}