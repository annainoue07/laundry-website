import { business } from '../data/business';

const { name, city, state, street, cityStateZip, phone, hours } = business;
// Keeps short pairs such as "5 AM" on one line.
const together = (value: string) => value.replaceAll(' ', '\u00a0');
const times = `${together(hours.opens)} to ${hours.closes}`;

const access = 'Wheelchair accessible entrance and parking lot';

// All English page text. Spanish and Armenian will each get a file like this.
export const en = {
  common: {
    skip: 'Skip to content',
    nav: 'Main',
    services: 'Services and prices',
    servicesShort: 'Prices',
    sample: 'Sample',
    contact: 'Contact and hours',
    contactShort: 'Contact',
    directions: 'Get directions',
    call: `Call ${phone.display}`,
    callShort: 'Call',
  },
  home: {
    title: `${name} | Laundromat in ${city}, ${state}`,
    description: `Self-service laundromat at ${street}, ${cityStateZip}. Open ${hours.days.toLowerCase()}, ${times}.`,
    heading: `Wash and dry in ${city}, ${times}`,
    intro: `${name} is a self-service laundromat on ${together(street.replace(/^\d+ /, ''))}, open ${hours.days.toLowerCase()}.`,
    servicesHeading: 'What you can do here',
    services: [
      { icon: 'washer', name: 'Wash', detail: 'Self-service washers in several sizes.' },
      { icon: 'dryer', name: 'Dry', detail: 'Self-service dryers.' },
      { icon: 'fold', name: 'Wash and fold', detail: 'Drop off your laundry.' },
      { icon: 'detergent', name: 'Supplies', detail: 'Detergent and laundry supplies.' },
    ],
    seePrices: 'See prices',
    days: hours.days,
    times,
    addressHeading: 'Address',
    phoneHeading: 'Phone',
    amenitiesHeading: 'Good to know',
    amenities: ['Wi-Fi', access],
  },
  services: {
    title: `Services and prices | ${name}`,
    description: `Washers, dryers, wash and fold, and laundry supplies at ${name} in ${city}, ${state}.`,
    heading: 'Services and prices',
    intro: `Self-service laundry, ${hours.days.toLowerCase()} from ${times}.`,
    sampleNotice: 'These are sample prices, not real ones. Please call for current prices.',
    washers: 'Washers',
    washersDetail: 'Self-service, priced by size.',
    size: 'Size',
    holds: 'Holds',
    price: 'Price',
    sizes: { small: 'Small', medium: 'Medium', large: 'Large', extraLarge: 'Extra large' },
    pounds: (pounds: number) => together(`${pounds} lb`),
    dryers: 'Dryers',
    perMinutes: (minutes: number) => `for ${minutes} minutes`,
    washAndFold: 'Wash and fold',
    perPound: 'per pound',
    washAndFoldDetail: (pounds: number) => `Drop off your laundry. ${pounds} lb minimum.`,
    supplies: 'Supplies',
    items: { detergent: 'Detergent', softener: 'Fabric softener', dryerSheets: 'Dryer sheets' },
  },
  contact: {
    title: `Contact and hours | ${name}`,
    description: `Find ${name} at ${street}, ${cityStateZip}. Call ${phone.display}. Open ${hours.days.toLowerCase()}, ${times}.`,
    heading: 'Contact and hours',
    intro: `Call us, or come by at ${together(street)} in ${city}.`,
    hoursHeading: 'Opening hours',
    days: hours.days,
    times,
    addressHeading: 'Address',
    access,
    phoneHeading: 'Phone',
    emailHeading: 'Email',
    sampleNotice: 'This is a sample address, not a real one. Please call instead.',
  },
  notFound: {
    title: `Page not found | ${name}`,
    description: `This page does not exist. Visit the ${name} home page instead.`,
    heading: 'Page not found',
    intro: 'The page may have moved, or the address may be mistyped.',
    home: 'Go to the home page',
  },
} as const;
