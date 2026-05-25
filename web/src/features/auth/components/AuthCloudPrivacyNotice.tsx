import { useTranslations } from "next-intl";
import { useLangfuseCloudRegion } from "@/src/features/organizations/hooks";

export const CloudPrivacyNotice = ({ action }: { action: string }) => {
  const t = useTranslations("auth.privacy");
  const { isLangfuseCloud } = useLangfuseCloudRegion();

  return isLangfuseCloud ? (
    <div className="text-muted-foreground mx-auto mt-10 max-w-lg text-center text-xs">
      {t.rich("notice", {
        action,
        terms: (chunks) => (
          <a
            href="https://langfuse.com/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="italic"
          >
            {chunks}
          </a>
        ),
        privacy: (chunks) => (
          <a
            href="https://langfuse.com/privacy"
            rel="noopener noreferrer"
            className="italic"
          >
            {chunks}
          </a>
        ),
        cookie: (chunks) => (
          <a
            href="https://langfuse.com/cookie-policy"
            rel="noopener noreferrer"
            className="italic"
          >
            {chunks}
          </a>
        ),
      })}
    </div>
  ) : null;
};
