import { business } from '../data/business';

const { name, city, state, street, cityStateZip, phone, hours } = business;
// Keeps short pairs such as "5 AM" on one line.
const together = (value: string) => value.replaceAll(' ', '\u00a0');
const times = `${together(hours.opens)} to ${hours.closes}`;

// All English page text. Spanish and Armenian will each get a file like this.
export const en = {
  common: {
    skip: 'Skip to content',
    nav: 'Main',
    services: 'Services',
    visit: 'Hours and location',
    visitShort: 'Hours',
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
    days: hours.days,
    times,
    addressHeading: 'Address',
    phoneHeading: 'Phone',
    amenitiesHeading: 'Good to know',
    amenities: ['Wi-Fi', 'Wheelchair accessible entrance and parking lot'],
  },
  notFound: {
    title: `Page not found | ${name}`,
    description: `This page does not exist. Visit the ${name} home page instead.`,
    heading: 'Page not found',
    intro: 'The page may have moved, or the address may be mistyped.',
    home: 'Go to the home page',
  },
} as const;
