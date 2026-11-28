import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import resourcesToBackend from 'i18next-resources-to-backend';

const supportedLngs = [
  'en', 'bg', 'es', 'fr', 'de', 'pt', 'ru',
  'zh-Hans', 'zh-Hant', 'zh', 'ja', 'ko',
  'ar', 'hi', 'bn', 'id', 'tr', 'vi',
  'it', 'pl', 'th', 'tl', 'nl', 'sv',
  'no', 'da', 'fi', 'cs', 'el', 'ro',
  'hu', 'uk', 'he', 'ms', 'ta', 'te', 'ur',
  'hr'
];

i18n
  .use(resourcesToBackend((language: string, namespace: string) => {
    // Normalization for Chinese
    const lang = language === 'zh' ? 'zh-Hans' : language;
    if (namespace === 'common') {
       return import(`../locales/${lang}/common.json`).catch(() => ({}));
    }
    if (namespace === 'share') {
       return import(`../locales/${lang}/share.json`).catch(() => ({}));
    }
    // Load module-specific translations dynamically
    return import(`../app/${namespace}/i18n/${lang}.json`).catch(() => ({}));
  }))
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    fallbackNS: 'common',
    supportedLngs: supportedLngs,
    ns: ['common', 'share'],
    defaultNS: 'common',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['querystring', 'navigator'],
      lookupQuerystring: 'lang',
      caches: [],
    },
    react: {
      useSuspense: false
    }
  });

export default i18n;
