/**
 * Todo lo que hay que tocar sin meterse en el código está aquí.
 * Estos datos salen en el aviso legal, la privacidad y el formulario.
 */

export const brand = {
  name: 'POYAGORDA',
  motto: 'Marketing con huevos.',
  slogan: 'Te auditamos el negocio. Sin anestesia y sin gilipolleces.',
  description:
    'POYAGORDA. Marketing sin corbata. Para montar un negocio hay que tener huevos. Para hacer que destaque, también. Auditorías sin anestesia y sin gilipolleces.',
  instagram: 'https://www.instagram.com/somospoyagorda/',
  instagramHandle: '@somospoyagorda',
  /** Pon la URL de TikTok cuando exista. Si está vacía, no se muestra. */
  tiktok: 'https://www.tiktok.com/@somospoyagorda',
};

export const legal = {
  /** Nombre y apellidos (autónomo) o razón social (sociedad). */
  owner: 'Alejandro Sánchez García',
  /** NIF o CIF. */
  taxId: '05333488H',
  /** Domicilio completo. */
  address: 'Calle Carrión de los Condes, 77, 28033 Madrid',
  /** Email para contacto y ejercicio de derechos RGPD. */
  email: 'cuentanos@poyagorda.com',
  /** Solo sociedades: datos del Registro Mercantil. Déjalo vacío si eres autónomo. */
  registry: '',
  /** Fecha de la última revisión de los textos legales. */
  updatedAt: '7 de noviembre de 2026',
};

/**
 * Proveedor que guarda los emails y envía la newsletter.
 * Debe coincidir con NEWSLETTER_PROVIDER en Vercel. Sale en la política de privacidad.
 */
export const newsletterProcessor = {
  name: 'Brevo (Sendinblue SAS)',
  location: 'Francia, Unión Europea',
  privacyUrl: 'https://www.brevo.com/es/legal/privacypolicy/',
};

/** Versión del texto de consentimiento. Cámbiala si cambias el texto del checkbox. */
export const CONSENT_VERSION = '2026-12-05';

/**
 * Campaña de Navidad (sudadera con QR).
 * El QR de la sudadera apunta a https://poyagorda.com/navidad: esa página muestra a Papá Noel
 * delante de la web. También se abre con ?desde=sudadera. Al acabar la campaña, pon activa: false
 * y /navidad mostrará la web normal.
 */
export const navidad = {
  activa: true,
  url: 'https://poyagorda.com/navidad',
};

/**
 * Campaña de Reyes (sudadera azul con QR: "Los Reyes Magos me han dejado algo para ti").
 * El QR apunta a https://poyagorda.com/reyes: Baltasar delante de la web. También se abre con
 * ?desde=reyes. Al acabar la campaña, pon activa: false y /reyes mostrará la web normal.
 */
export const reyes = {
  activa: true,
  url: 'https://poyagorda.com/reyes',
};
