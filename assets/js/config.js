/**
 * PK-Bayes - Configuración central del sitio
 * ---------------------------------------------------------------
 * Edita este archivo para conectar los pagos de Stripe y la app clínica.
 *
 * OPCIÓN A (Recomendada - Stripe Payment Link):
 * 1) Ve a https://dashboard.stripe.com/payment-links
 * 2) Crea un enlace de pago para "Plan Completo PK-Bayes ($1.350 USD/año recurrente)"
 * 3) Pega la URL generada en STRIPE_PAYMENT_LINK (ej: "https://buy.stripe.com/...")
 *
 * OPCIÓN B (Stripe Checkout Client-Only con Price ID):
 * 1) Pega tu clave pública en STRIPE_PUBLISHABLE_KEY ("pk_live_..." o "pk_test_...")
 * 2) Pega el Price ID de tu producto en PRICES.plan_completo.id ("price_...")
 */
window.PKBAYES_CONFIG = {
  // URL de acceso a la aplicación clínica PK-Bayes
  APP_URL: "https://app.pk-bayes.com",

  // URL directa de registro / prueba gratuita (15 días)
  REGISTER_URL: "https://app.pk-bayes.com",

  // Email de contacto comercial / soporte
  CONTACT_EMAIL: "pabloisaezr@gmail.com",

  // Envío automático del formulario de piloto (Google Apps Script: avisa a Pablo + copia al solicitante)
  // Pega aquí la URL /exec generada desde tools/google-apps-script-piloto.gs
  PILOT_APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbx7HzO4farUzXaoc-4pfkSBDry8uteMpEdCQAJ0MJvbIkNsszoB-SCvdVbKi4tRw8E/exec",

  // Respaldo automático mientras PILOT_APPS_SCRIPT_URL esté vacío (Web3Forms -> pabloisaezr@gmail.com)
  WEB3FORMS_ENDPOINT: "https://api.web3forms.com/submit",
  WEB3FORMS_ACCESS_KEY: "ef59e4fc-466c-4970-8637-39ca523ce1b2",

  // OPCIÓN A: Enlace de pago directo de Stripe (Payment Link)
  // Si tienes un Payment Link de Stripe, pégalo aquí:
  STRIPE_PAYMENT_LINK: "https://buy.stripe.com/test_cNi5kv8ns6BUgZHgoNeQM01",

  // OPCIÓN B: Checkout con Stripe.js
  STRIPE_PUBLISHABLE_KEY: "pk_test_51U2NE3191OQzNkCPqF3NAKDjcDCDs91h4tWI9ctVDWPHDL5CG16q7eJAIfM2dGzenKkpofmmWxXfwyPlenxfNtsQ00DqMxReFf",

  PRICES: {
    plan_completo: {
      id: "price_1U7faR191OQzNkCPVWuSVqmA",
      mode: "subscription",
    },
  },

  // Páginas de redirección tras el checkout
  successPath: "gracias.html",
  cancelPath: "precios.html",
};
