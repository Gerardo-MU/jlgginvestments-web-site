// Este componente representa un formulario de contacto, 
// diseñado para ser utilizado en la sección de contacto del sitio web.

// Se imorta el hook 'use client' para indicar que este componente se renderizará en el cliente,
// para manejar eventos como el envío del formulario.
"use client";

interface ContactFormProps {
  dict: any;
}

export default function ContactForm({ dict }: ContactFormProps) {
  // Lógica de envío simulada
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulario enviado");
    // ----------------------------------------------------------
    // Lógica de envío para llamada a una API o servicio de email
    // ----------------------------------------------------------
  };

  return (
    <div className="bg-surface rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10 max-w-2xl mx-auto w-full">
      
      {/* Encabezado del Formulario */}
      <div className="text-center mb-10">
        <h2 className="font-heading text-3xl font-bold text-primary-dark mb-3">
          {dict.contact.title}
        </h2>
        <p className="text-text-dim text-lg">
          {dict.contact.subtitle}
        </p>
      </div>

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Fila: Nombre y Teléfono (2 columnas en desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campo: Nombre */}
          <div>
            <label htmlFor="name" className="form-label">
              {dict.contact.form.name_label}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              className="form-input"
              placeholder={dict.contact.form.name_placeholder}
            />
          </div>

          {/* Campo: Teléfono */}
          <div>
            <label htmlFor="phone" className="form-label">
              {dict.contact.form.phone_label}
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              className="form-input"
              placeholder={dict.contact.form.phone_placeholder}
            />
          </div>
        </div>

        {/* Campo: Email (Ancho completo) */}
        <div>
          <label htmlFor="email" className="form-label">
            {dict.contact.form.email_label}
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="form-input"
            placeholder={dict.contact.form.email_placeholder}
          />
        </div>

        {/* Campo: Mensaje */}
        <div>
          <label htmlFor="message" className="form-label">
            {dict.contact.form.message_label}
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            className="form-input resize-y" // Permite al usuario redimensionar solo verticalmente
            placeholder={dict.contact.form.message_placeholder}
          ></textarea>
        </div>

        {/* Botón de Envío */}
        <div className="pt-4 text-center">
          <button
            type="submit"
            className="btn btn-primary w-full md:w-auto md:px-12"
          >
            {dict.contact.form.submit_button}
          </button>
        </div>

      </form>
    </div>
  );
}