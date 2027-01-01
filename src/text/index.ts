import { en } from './en';
import { es } from './es';

const languages = { en, es };

// Each page is built once per language: English at `/`, Spanish at `/es/`.
export const languagePaths = [{ params: { lang: undefined } }, { params: { lang: 'es' } }];

// Pages that exist in every language. The "page not found" page is English only.
const translated = ['/', '/services/', '/contact/', '/faq/'];

/** Text and links for the language of the page being built (`Astro.currentLocale`). */
export function useLanguage(locale: string | undefined) {
  const lang = locale === 'es' ? 'es' : 'en';
  const other = lang === 'es' ? 'en' : 'es';
  const prefix = { en: '', es: '/es' };

  return {
    lang,
    /** Whether this address is a page that exists in both languages. */
    isTranslated: (pathname: string) => translated.includes(pathname.slice(prefix[lang].length)),
    text: languages[lang],
    /** The address of a page in this language. */
    link: (path: string) => prefix[lang] + path,
    /** The same page in the other language, or its home page if there is none. */
    otherLanguage: (pathname: string) => {
      const path = `${pathname.slice(prefix[lang].length).replace(/\/$/, '')}/`;
      return {
        lang: other,
        name: languages[other].common.languageName,
        href: prefix[other] + (translated.includes(path) ? path : '/'),
      };
    },
  };
}
