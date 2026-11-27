/**
 * ============================================================================
 * CONFIGURACIÓN EDITABLE — DEL PANA BARBER CLUB
 * ============================================================================
 *Completa estos campos cuando tengas los datos definitivos del establecimiento.
 * Mientras permanezcan vacíos (""), la página conservará placeholders claros
 * sin mostrar teléfonos, direcciones, correos ni perfiles inventados.
 */

window.DEL_PANA_CONFIG = {
  // Opción 1: Enlace directo a plataforma de reservas (ej. "https://agendapro.com/..." o "https://wa.me/584120000000")
  bookingUrl: "",

  // Opción 2: Número de WhatsApp únicamente con código de país y dígitos (ej. "584120000000")
  // Si se define, el modal armará automáticamente el mensaje personalizado hacia WhatsApp.
  whatsappNumber: "",

  // Si es true y existe bookingUrl, los botones de reserva redirigen directamente sin abrir el selector previo.
  directExternalBooking: false,

  // Datos de contacto opcionales para el pie de página (dejar "" para mantener el placeholder visible)
  contact: {
    phoneDisplay: "",     // Ej: "+58 412 000 0000"
    phoneHref: "",        // Ej: "https://wa.me/584120000000" o "tel:+584120000000"
    location: "",         // Ej: "Av. Principal, Local 4, Caracas"
    email: "",            // Ej: "contacto@tudominio.com"
    hoursLine1: "",       // Ej: "Lun - Sáb"
    hoursLine2: ""        // Ej: "10:00 a.m. – 8:00 p.m."
  },

  // Perfiles de redes sociales opcionales (dejar "" para mantener el placeholder)
  socials: {
    instagram: "",        // Ej: "https://instagram.com/tuusuario"
    tiktok: "",           // Ej: "https://tiktok.com/@tuusuario"
    youtube: ""           // Ej: "https://youtube.com/@tucanal"
  }
};
