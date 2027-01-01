import { answers } from '../data/answers';
import { business } from '../data/business';

const { name, city, state, street, cityStateZip, phone, hours } = business;
// Keeps short pairs such as "5 AM" on one line.
const together = (value: string) => value.replaceAll(' ', '\u00a0');
const times = `${together(hours.opens)} to ${hours.closes}`;

const access = 'Wheelchair accessible entrance and parking lot';

// All English page text. `es.ts` has the same text in Spanish.
export const en = {
  common: {
    languageName: 'English',
    draftNotice: '',
    shareImage: `${name}, a laundromat in ${city}, ${state}`,
    skip: 'Skip to content',
    nav: 'Main',
    home: 'Home',
    services: 'Services and prices',
    servicesShort: 'Prices',
    sample: 'Sample',
    contact: 'Contact and hours',
    contactShort: 'Contact',
    faq: 'FAQ',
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
      { icon: 'washer' as const, name: 'Wash', detail: 'Self-service washers in several sizes.' },
      { icon: 'dryer' as const, name: 'Dry', detail: 'Self-service dryers.' },
      { icon: 'fold' as const, name: 'Wash and fold', detail: 'Drop off your laundry.' },
      { icon: 'detergent' as const, name: 'Supplies', detail: 'Detergent and laundry supplies.' },
    ],
    seePrices: 'See prices',
    days: hours.days as string,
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
    days: hours.days as string,
    times,
    addressHeading: 'Address',
    access,
    phoneHeading: 'Phone',
    emailHeading: 'Email',
    sampleNotice: 'This is a sample address, not a real one. Please call instead.',
  },
  faq: {
    title: `Questions and answers | ${name}`,
    description: `How to pay, last wash times, parking and help with machines at ${name} in ${city}, ${state}.`,
    heading: 'Questions and answers',
    intro: 'What to know before you come in.',
    sampleNotice: 'Answers marked "Sample" are not confirmed yet. Please call to check.',
    questions: [
      {
        question: 'When are you open?',
        answer: `${hours.days}, ${times}.`,
        sample: false,
      },
      {
        question: 'What time are the last wash and last dry?',
        answer: `Start your last wash by ${together(answers.lastLoads.wash)} and your last dry by ${together(answers.lastLoads.dry)}.`,
        sample: answers.lastLoads.sample,
      },
      {
        question: 'How do I pay?',
        answer: 'The machines take a reloadable card. Add cash to the card, then use it to pay.',
        sample: answers.payment.sample,
      },
      {
        question: 'What happens to money left on my card?',
        answer: 'It stays on the card for your next visit.',
        sample: answers.balance.sample,
      },
      {
        question: 'What if a machine has a problem?',
        answer: `Note the machine number and call us at ${together(phone.display)}.`,
        sample: answers.problems.sample,
      },
      {
        question: 'How long does wash and fold take?',
        answer: `Laundry you drop off is ready ${answers.washAndFold.ready}.`,
        sample: answers.washAndFold.sample,
      },
      {
        question: 'Is there parking?',
        answer: 'Yes. There is a wheelchair accessible parking lot.',
        sample: false,
      },
      { question: 'Is there Wi-Fi?', answer: 'Yes.', sample: false },
    ],
    moreHeading: 'Have another question?',
  },
  notFound: {
    title: `Page not found | ${name}`,
    description: `This page does not exist. Visit the ${name} home page instead.`,
    heading: 'Page not found',
    intro: 'The page may have moved, or the address may be mistyped.',
    home: 'Go to the home page',
  },
};

export type Text = typeof en;
