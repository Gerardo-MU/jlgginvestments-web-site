import Link from "next/link";

interface FooterProps {
  lang: string;
  dict: any; // Idealmente tipado, pero any sirve para avanzar rápido
}

export default function Footer({ lang, dict }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary-dark text-text-inverted pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 border-b border-primary-light/30 pb-8">
          
          {/* Columna 1: Marca y Descripción */}
          <div className="space-y-4">
            <h3 className="font-heading text-xl font-bold tracking-wider uppercase">
              {dict.home.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              {dict.footer.about_text}
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-primary-light">
              {dict.footer.links_title}
            </h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <Link href={`/${lang}`} className="hover:text-white transition-colors">
                  {dict.navbar.home}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/productos`} className="hover:text-white transition-colors">
                  {dict.navbar.products}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/contact`} className="hover:text-white transition-colors">
                  {dict.navbar.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Información de Contacto */}
          <div className="space-y-4">
            <h4 className="font-heading text-lg font-bold text-primary-light">
              {dict.footer.contact_title}
            </h4>
            <ul className="space-y-3 text-sm text-gray-300">
              {/* Dirección */}
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-accent shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>{dict.footer.address}</span>
              </li>
              
              {/* Teléfono */}
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href={`tel:${dict.footer.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-white transition-colors">
                  {dict.footer.phone}
                </a>
              </li>
              
              {/* Correo Electrónico */}
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-accent shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href={`mailto:${dict.footer.email}`} className="hover:text-white transition-colors">
                  {dict.footer.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Derechos de Autor */}
        <div className="text-center text-sm text-gray-400">
          <p>&copy; {currentYear} {dict.home.title}. {dict.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}