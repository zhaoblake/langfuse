import en from "@/src/features/i18n/messages/en.json";
import zhCN from "@/src/features/i18n/messages/zh-CN.json";
import { defaultLocale } from "@/src/features/i18n/config";
import { getMessages } from "@/src/features/i18n/messages";
import {
  persistLocale,
  pushLocale,
} from "@/src/features/i18n/LanguageSwitcher";

function flattenKeys(value: unknown, prefix = ""): string[] {
  if (value === null || typeof value !== "object") return [prefix];

  return Object.entries(value).flatMap(([key, nestedValue]) =>
    flattenKeys(nestedValue, prefix ? `${prefix}.${key}` : key),
  );
}

function flattenMessages(
  value: unknown,
  prefix = "",
): Array<{ key: string; message: string }> {
  if (typeof value === "string") return [{ key: prefix, message: value }];
  if (value === null || typeof value !== "object") return [];

  return Object.entries(value).flatMap(([key, nestedValue]) =>
    flattenMessages(nestedValue, prefix ? `${prefix}.${key}` : key),
  );
}

function extractIcuArgumentNames(message: string): string[] {
  return Array.from(message.matchAll(/\{([a-zA-Z][\w]*)[\s,}]/g), ([, name]) =>
    String(name),
  ).sort();
}

describe("i18n messages", () => {
  it("keeps English and Simplified Chinese message keys in sync", () => {
    expect(flattenKeys(zhCN).sort()).toEqual(flattenKeys(en).sort());
  });

  it("keeps ICU argument names in sync across locales", () => {
    const zhCNMessagesByKey = new Map(
      flattenMessages(zhCN).map(({ key, message }) => [key, message]),
    );

    for (const { key, message } of flattenMessages(en)) {
      expect(extractIcuArgumentNames(zhCNMessagesByKey.get(key) ?? "")).toEqual(
        extractIcuArgumentNames(message),
      );
    }
  });

  it("falls back to English messages for unknown locales", () => {
    expect(getMessages("fr")).toStrictEqual(en);
    expect(getMessages(undefined)).toBe(getMessages(defaultLocale));
  });
});

describe("locale switching", () => {
  beforeEach(() => {
    document.cookie = "NEXT_LOCALE=; path=/; max-age=0";
  });

  it("persists the selected locale in NEXT_LOCALE", () => {
    persistLocale("zh-CN");

    expect(document.cookie).toContain("NEXT_LOCALE=zh-CN");
  });

  it("preserves route state when switching locales", () => {
    const push = vi.fn();

    pushLocale(
      {
        pathname: "/project/[projectId]/traces",
        query: { projectId: "project-1", filter: "recent" },
        asPath: "/project/project-1/traces?filter=recent#row-1",
        push,
      },
      "zh-CN",
      "en",
    );

    expect(push).toHaveBeenCalledWith(
      {
        pathname: "/project/[projectId]/traces",
        query: { projectId: "project-1", filter: "recent" },
      },
      "/project/project-1/traces?filter=recent#row-1",
      { locale: "zh-CN" },
    );
    expect(document.cookie).toContain("NEXT_LOCALE=zh-CN");
  });

  it("does not push a new route when selecting the current locale", () => {
    const push = vi.fn();

    pushLocale(
      {
        pathname: "/auth/sign-in",
        query: {},
        asPath: "/auth/sign-in",
        push,
      },
      "en",
      "en",
    );

    expect(push).not.toHaveBeenCalled();
  });
});
