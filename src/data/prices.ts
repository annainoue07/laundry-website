// SAMPLE DATA: every number here is made up so the page can be designed.
// Replace it with the owner's answers, then set `sample` to false. While it is
// true, the page shows "Sample" labels and the tests require `noindex`.
export const prices: Prices = {
  sample: true,
  washers: [
    { size: 'small', pounds: 20, price: 4 },
    { size: 'medium', pounds: 40, price: 7 },
    { size: 'large', pounds: 60, price: 9.5 },
    { size: 'extraLarge', pounds: 80, price: 12 },
  ],
  dryer: { price: 0.5, minutes: 8 },
  washAndFold: { pricePerPound: 1.75, minimumPounds: 15 },
  supplies: [
    { item: 'detergent', price: 1.5 },
    { item: 'softener', price: 1.5 },
    { item: 'dryerSheets', price: 1 },
  ],
};

interface Prices {
  sample: boolean;
  washers: { size: 'small' | 'medium' | 'large' | 'extraLarge'; pounds: number; price: number }[];
  dryer: { price: number; minutes: number };
  washAndFold: { pricePerPound: number; minimumPounds: number };
  supplies: { item: 'detergent' | 'softener' | 'dryerSheets'; price: number }[];
}

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
