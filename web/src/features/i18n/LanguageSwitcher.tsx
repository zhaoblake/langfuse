"use client";

import { Globe2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { type NextRouter, useRouter } from "next/router";
import {
  defaultLocale,
  getAppLocale,
  isAppLocale,
  localeLabels,
  locales,
  type AppLocale,
} from "@/src/features/i18n/config";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { cn } from "@/src/utils/tailwind";

export const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

export function persistLocale(locale: AppLocale) {
  if (typeof document === "undefined") return;
  document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`;
}

export function pushLocale(
  router: Pick<NextRouter, "pathname" | "query" | "asPath" | "push">,
  nextLocale: AppLocale,
  currentLocale: AppLocale,
) {
  if (nextLocale === currentLocale) return;
  persistLocale(nextLocale);
  void router.push(
    { pathname: router.pathname, query: router.query },
    router.asPath,
    { locale: nextLocale === defaultLocale ? defaultLocale : nextLocale },
  );
}

export function LanguageSwitcher({ className }: { className?: string }) {
  const router = useRouter();
  const t = useTranslations("language");
  const currentLocale = getAppLocale(router.locale);

  const switchLocale = (nextLocale: AppLocale) => {
    pushLocale(router, nextLocale, currentLocale);
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Globe2 className="text-muted-foreground h-4 w-4" aria-hidden="true" />
      <span className="shrink-0 text-sm whitespace-nowrap">{t("label")}</span>
      <Select
        value={currentLocale}
        onValueChange={(value) => {
          if (isAppLocale(value)) switchLocale(value);
        }}
      >
        <SelectTrigger className="h-8 min-w-32" aria-label={t("switchTo")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {locales.map((locale) => (
            <SelectItem key={locale} value={locale}>
              {localeLabels[locale]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
