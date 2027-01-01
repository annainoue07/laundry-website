# Laundry website: version 1 spec

Items marked `TODO` are facts only the owner knows. Do not launch the site while
any remain, or while any page shows sample data.

## Goal

A visitor on a phone can find out what we do, what it costs, when we are open
and where we are, then call, message or get directions in one tap.

## Business facts

Looked up on 2026-12-30. "Listed" means it came from public listings and the
owner has not confirmed it yet.

| Fact | Value | Status |
| --- | --- | --- |
| Business name | Laundry World | Given by project lead |
| Address | 301 N Verdugo Rd, Glendale, CA 91206 | Listed: Google, MapQuest |
| Phone | (818) 662-9991 | Listed: Google, MapQuest |
| Opening hours | Every day, 5 AM to 12 AM (midnight) | Listed: Google, MapQuest |
| Holiday hours | New Year's Eve 2026: 5 AM to 1 AM | Listed: Google |
| Accessibility | Wheelchair accessible entrance and parking lot | Listed: Google |
| Parking | Small free lot, street parking | Customer reviews |
| Wi-Fi | Yes | Listed: MapQuest |
| Vending machines | Yes | Yelp photo caption, on MapQuest |
| Payment | Reloadable card, loaded with cash | Customer reviews |
| Messaging and email | TODO | |
| Site languages | English, Spanish, Armenian | Chosen by project lead |
| Currency | USD | From location |
| Logo and photos | TODO: use the owner's own, not photos from Google or Yelp | |
| Domain name | TODO: no official website found | |

## Services and prices

Do not publish prices from reviews. They conflict and may be out of date.

Until the owner answers, the page shows made-up sample prices, machine sizes and
a wash and fold minimum, all labeled "Sample". They live in `src/data/prices.ts`.
The Contact page shows a sample email address, set in `src/data/business.ts`.
The FAQ shows sample answers about payment, unused card balance, last wash and
dry times, machine problems and wash and fold time, set in `src/data/answers.ts`.

The Spanish pages are a draft and say so at the top, until a fluent speaker checks
them. Armenian is not started.

| Service | Price | Status |
| --- | --- | --- |
| Self-service washers, several sizes | TODO | Listed: MapQuest, reviews |
| Self-service dryers | TODO | Listed: MapQuest, reviews |
| Wash and fold (drop-off) | TODO | Listed: MapQuest; owner to confirm |
| Detergent and supplies | TODO | Listed: MapQuest, review |

Dry cleaning, ironing, and pickup and delivery: no evidence found, so leave out
unless the owner confirms them.

## Questions for the owner

- [ ] Are the address, phone number and daily hours correct?
- [ ] Are the Wi-Fi, parking, vending and wheelchair access details correct?
- [ ] Is drop-off wash and fold offered? What are the price and turnaround time?
- [ ] What are the current washer prices by size, and the dryer price?
- [ ] What times are the last wash and last dry?
- [ ] How do customers pay, and can they get unused card balance back?
- [ ] What should customers do when a machine fails or they need a refund?
- [ ] Which email address or text number, if any, should be shown?
- [ ] Is there a logo, and are there photos we have permission to use?
- [ ] Is there a domain name?
- [ ] Who can check the Spanish and Armenian text?

## Pages

1. **Home**: what we do, main services, opening hours, call and directions buttons
2. **Services and prices**: the full table above
3. **About**: short story and photos
4. **Contact**: address, map link, hours, phone, messaging, email
5. **FAQ**: how the payment card works, last wash and last dry times, parking,
   refunds for machine problems, wash and fold turnaround
6. **Not found (404)**: a link back home

Call and directions buttons stay easy to reach on every page on a phone.

## Not in version 1

Online booking, payments, customer accounts, delivery tracking, a blog, an admin
page, and a contact form (visitors call or message instead).

## Technical choices

- **Astro with TypeScript**: produces fast, plain pages, suited to an information site
- **Tailwind CSS**: consistent styling
- **One typed file for business facts and prices**: a price changes in one place
- **Astro built-in language routing**: English at `/`, Spanish at `/es/`, Armenian at `/hy/`
- **Playwright**: automated checks in a real browser
- **Cloudflare Workers static hosting**: no server or database

## Launch steps

1. Replace all sample data, and have the Spanish draft checked.
2. Connect the domain in Cloudflare, and set it as `site` in `astro.config.mjs`.
3. Remove the `noindex` tag from `src/layouts/Base.astro`, with the owner's approval.

## Done means

- [ ] Every page works at 375 px and 1280 px wide with no sideways scrolling
- [ ] Call, message, email and directions links open the correct destination
- [ ] Lint, type checks, browser tests and build pass
- [ ] Lighthouse mobile scores are 90 or higher in all categories
- [ ] Text contrast and keyboard navigation meet WCAG 2.2 AA
- [ ] Each page has a title and description; LocalBusiness structured data is valid
- [ ] The owner has confirmed every "Listed" and review-based fact
- [ ] No `TODO`, placeholder text or sample data remains
- [ ] A fluent speaker has checked the Spanish and Armenian text
- [ ] The owner has approved prices and wording
