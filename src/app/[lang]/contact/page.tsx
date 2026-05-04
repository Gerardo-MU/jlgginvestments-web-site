import { getDictionary } from "@/lib/get-dictionary";
import ContactForm from "@/components/ContactForm";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ lang: "es" | "en" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <main className="min-h-screen bg-surface-off py-12 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Se podría agregar un mapa de Google o información de sucursales en el futuro */}
        
        {/* Componente Formulario de Contacto */}
        <ContactForm dict={dict} />
        
      </div>
    </main>
  );
}