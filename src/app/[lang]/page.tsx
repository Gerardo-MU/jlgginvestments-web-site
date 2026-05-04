/**
 * Archivo: src/app/[lang]/page.tsx
 * Descripción: Página principal que muestra el título y subtítulo según el idioma seleccionado.
 * Autor: Gerardo Martínez
 * Fecha: 2 de marzo de 2026
**/

import { getDictionary } from "@/lib/get-dictionary";

import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: "es" | "en" }>; 
}) {
  const { lang } = await params; 
  const dict = await getDictionary(lang);

  return (
    <main className="p-6 flex min-h-screen flex-col items-center justify-between ">

      {/* Componente Hero */}
      <Hero lang={lang} dict={dict} />
      
    </main>
  );
}