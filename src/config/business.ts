/**
 * Soflyx's business details, in one place. The contact page, the footer, the
 * legal pages and the data search engines read all come from here.
 *
 * Copy the address exactly as it is printed on the Udyam certificate. Google
 * requires the name and address to match the Dun & Bradstreet profile exactly.
 */
export const business = {
  legalName: 'Soflyx',
  tagline: 'Mobile App Development & Software Publishing',
  description: 'Software company in India that builds and publishes its own products, including Dexto and PaisaNote.',
  url: 'https://www.soflyx.com',
  email: 'support@soflyx.com',
  phone: '+91-9120096733',
  hours: 'Mon–Sat, 10:00 AM – 6:00 PM IST',

  // TODO: fill in all four from the Udyam certificate. Until then the live site
  // leaves the address out, and `npm run dev` shows a yellow reminder instead.
  address: {
    street: '',
    city: '',
    state: '',
    pin: '',
    country: 'India',
  },
};

const { street, city, state, pin, country } = business.address;

/** The full address on one line, or null until it has been filled in. */
export const addressLine =
  street && city && state && pin ? `${street}, ${city}, ${state}, ${pin}, ${country}` : null;

export const emailHref = `mailto:${business.email}`;
export const phoneHref = `tel:${business.phone.replace(/[^+\d]/g, '')}`;
