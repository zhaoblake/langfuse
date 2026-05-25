import { defaultLocale, getAppLocale } from "./config";
import type { AppLocale } from "./config";
import enMessages from "./messages/en.json";
import zhCNMessages from "./messages/zh-CN.json";

export type AppMessages = typeof enMessages;

const messagesByLocale = {
  en: enMessages,
  "zh-CN": zhCNMessages,
} satisfies Record<AppLocale, AppMessages>;

export function getMessages(locale: string | undefined): AppMessages {
  return (
    messagesByLocale[getAppLocale(locale)] ?? messagesByLocale[defaultLocale]
  );
}
