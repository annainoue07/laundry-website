// What the FAQ page says about how the business works.
// SAMPLE DATA: `sample: true` marks an answer the owner has not given yet. The
// page labels it "Sample" and the tests require `noindex`. Once the owner
// answers, correct the details here and the wording in `src/text/en.ts`, then
// set `sample` to false.
export const answers = {
  // Customer reviews mention a card loaded with cash. The rest is made up.
  payment: { sample: true as boolean },
  balance: { sample: true as boolean },
  lastLoads: { sample: true as boolean, wash: '10:30 PM', dry: '11:15 PM' },
  problems: { sample: true as boolean },
  washAndFold: { sample: true as boolean, ready: 'the next day' as const },
};
