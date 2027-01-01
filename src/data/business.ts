// The one place for business facts. SPEC.md records where each came from
// and which still need the owner's confirmation.
export const business = {
  name: 'Laundry World',
  city: 'Glendale',
  state: 'CA',
  street: '301 N Verdugo Rd',
  cityStateZip: 'Glendale, CA 91206',
  phone: { display: '(818) 662-9991', href: 'tel:+18186629991' },
  // SAMPLE: made up until the owner answers. example.com never reaches a person.
  email: { address: 'hello@example.com', sample: true as boolean },
  hours: { days: 'Every day', opens: '5 AM', closes: 'midnight' },
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Laundry+World%2C+301+N+Verdugo+Rd%2C+Glendale%2C+CA+91206',
} as const;
