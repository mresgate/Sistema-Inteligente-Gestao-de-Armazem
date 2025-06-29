import { ptPTTranslations } from './pt-PT';
import { enTranslations } from './en';
import { esTranslations } from './es';

export const translations = {
  'pt-PT': ptPTTranslations,
  'en': enTranslations,
  'es': esTranslations,
};

export type TranslationKey = keyof typeof ptPTTranslations;
export type LanguageCode = keyof typeof translations; 