import {
  defaultLocale as configuredDefaultLocale,
  locales as configuredLocales,
} from "@/i18n.locales.mjs";

export const locales = configuredLocales;

export const defaultLocale = configuredDefaultLocale;

export type AppLocale = (typeof locales)[number];

export const localeLabels: Record<AppLocale, string> = {
  en: "English",
  "zh-CN": "简体中文",
};

export function isAppLocale(locale: string | undefined): locale is AppLocale {
  return locales.some((supportedLocale) => supportedLocale === locale);
}

export function getAppLocale(locale: string | undefined): AppLocale {
  return isAppLocale(locale) ? locale : defaultLocale;
}
