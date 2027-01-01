import { answers } from '../data/answers';
import { business } from '../data/business';
import type { Text } from './en';

const { name, city, state, street, cityStateZip, phone, hours } = business;
const together = (value: string) => value.replaceAll(' ', '\u00a0');

// If one of these facts changes, `pnpm check` fails until it is translated here.
const days: Record<typeof hours.days, string> = { 'Every day': 'Todos los días' };
const closes: Record<typeof hours.closes, string> = { midnight: 'medianoche' };
const ready: Record<typeof answers.washAndFold.ready, string> = {
  'the next day': 'al día siguiente',
};

const everyDay = days[hours.days];
const times = `de ${together(hours.opens)} a ${closes[hours.closes]}`;
const access = 'Entrada y estacionamiento accesibles para sillas de ruedas';

// DRAFT: a fluent speaker has not checked this yet. Set `draftNotice` to '' once
// they have.
export const es: Text = {
  common: {
    languageName: 'Español',
    draftNotice: 'Borrador: falta que una persona que hable español revise esta traducción.',
    shareImage: `${name}, una lavandería en ${city}, ${state}`,
    skip: 'Ir al contenido',
    nav: 'Principal',
    home: 'Inicio',
    services: 'Servicios y precios',
    servicesShort: 'Precios',
    sample: 'Ejemplo',
    contact: 'Contacto y horario',
    contactShort: 'Contacto',
    faq: 'Preguntas',
    directions: 'Cómo llegar',
    call: `Llamar al ${phone.display}`,
    callShort: 'Llamar',
  },
  home: {
    title: `${name} | Lavandería en ${city}, ${state}`,
    description: `Lavandería de autoservicio en ${street}, ${cityStateZip}. Abierta ${everyDay.toLowerCase()}, ${times}.`,
    heading: `Lave y seque en ${city}, ${times}`,
    intro: `${name} es una lavandería de autoservicio en ${together(street.replace(/^\d+ /, ''))}, abierta ${everyDay.toLowerCase()}.`,
    servicesHeading: 'Lo que puede hacer aquí',
    services: [
      { icon: 'washer', name: 'Lavar', detail: 'Lavadoras de autoservicio de varios tamaños.' },
      { icon: 'dryer', name: 'Secar', detail: 'Secadoras de autoservicio.' },
      { icon: 'fold', name: 'Lavado y doblado', detail: 'Deje su ropa con nosotros.' },
      { icon: 'detergent', name: 'Productos', detail: 'Detergente y productos para lavar.' },
    ],
    seePrices: 'Ver precios',
    days: everyDay,
    times: `${together(hours.opens)} a ${closes[hours.closes]}`,
    addressHeading: 'Dirección',
    phoneHeading: 'Teléfono',
    amenitiesHeading: 'Información útil',
    amenities: ['Wi-Fi', access],
  },
  services: {
    title: `Servicios y precios | ${name}`,
    description: `Lavadoras, secadoras, lavado y doblado, y productos para lavar en ${name}, ${city}, ${state}.`,
    heading: 'Servicios y precios',
    intro: `Lavandería de autoservicio, ${everyDay.toLowerCase()} ${times}.`,
    sampleNotice:
      'Estos precios son ejemplos, no son reales. Llame para conocer los precios actuales.',
    washers: 'Lavadoras',
    washersDetail: 'De autoservicio, con precio según el tamaño.',
    size: 'Tamaño',
    holds: 'Capacidad',
    price: 'Precio',
    sizes: {
      small: 'Pequeña',
      medium: 'Mediana',
      large: 'Grande',
      extraLarge: 'Extra grande',
    },
    pounds: (pounds) => together(`${pounds} lb`),
    dryers: 'Secadoras',
    perMinutes: (minutes) => `por ${minutes} minutos`,
    washAndFold: 'Lavado y doblado',
    perPound: 'por libra',
    washAndFoldDetail: (pounds) => `Deje su ropa con nosotros. Mínimo ${together(`${pounds} lb`)}.`,
    supplies: 'Productos',
    items: {
      detergent: 'Detergente',
      softener: 'Suavizante',
      dryerSheets: 'Toallitas para secadora',
    },
  },
  contact: {
    title: `Contacto y horario | ${name}`,
    description: `${name} está en ${street}, ${cityStateZip}. Llame al ${phone.display}. Abierta ${everyDay.toLowerCase()}, ${times}.`,
    heading: 'Contacto y horario',
    intro: `Llámenos o visítenos en ${together(street)}, ${city}.`,
    hoursHeading: 'Horario',
    days: everyDay,
    times: `${together(hours.opens)} a ${closes[hours.closes]}`,
    addressHeading: 'Dirección',
    access,
    phoneHeading: 'Teléfono',
    emailHeading: 'Correo electrónico',
    sampleNotice: 'Esta dirección es un ejemplo, no es real. Mejor llámenos.',
  },
  faq: {
    title: `Preguntas y respuestas | ${name}`,
    description: `Cómo pagar, hora del último lavado, estacionamiento y ayuda con las máquinas en ${name}, ${city}, ${state}.`,
    heading: 'Preguntas y respuestas',
    intro: 'Lo que debe saber antes de venir.',
    sampleNotice:
      'Las respuestas marcadas "Ejemplo" aún no están confirmadas. Llame para verificar.',
    questions: [
      {
        question: '¿Cuál es el horario?',
        answer: `${everyDay}, ${times}.`,
        sample: false,
      },
      {
        question: '¿A qué hora son el último lavado y el último secado?',
        answer: `Empiece su último lavado antes de las ${together(answers.lastLoads.wash)} y su último secado antes de las ${together(answers.lastLoads.dry)}.`,
        sample: answers.lastLoads.sample,
      },
      {
        question: '¿Cómo se paga?',
        answer:
          'Las máquinas funcionan con una tarjeta recargable. Cargue efectivo en la tarjeta y úsela para pagar.',
        sample: answers.payment.sample,
      },
      {
        question: '¿Qué pasa con el saldo que queda en mi tarjeta?',
        answer: 'Se queda en la tarjeta para su próxima visita.',
        sample: answers.balance.sample,
      },
      {
        question: '¿Qué hago si una máquina tiene un problema?',
        answer: `Anote el número de la máquina y llámenos al ${together(phone.display)}.`,
        sample: answers.problems.sample,
      },
      {
        question: '¿Cuánto tarda el lavado y doblado?',
        answer: `La ropa que deja está lista ${ready[answers.washAndFold.ready]}.`,
        sample: answers.washAndFold.sample,
      },
      {
        question: '¿Hay estacionamiento?',
        answer: 'Sí. Hay un estacionamiento accesible para sillas de ruedas.',
        sample: false,
      },
      { question: '¿Hay Wi-Fi?', answer: 'Sí.', sample: false },
    ],
    moreHeading: '¿Tiene otra pregunta?',
  },
  notFound: {
    title: `Página no encontrada | ${name}`,
    description: `Esta página no existe. Visite la página de inicio de ${name}.`,
    heading: 'Página no encontrada',
    intro: 'Es posible que la página se haya movido o que la dirección esté mal escrita.',
    home: 'Ir a la página de inicio',
  },
};
