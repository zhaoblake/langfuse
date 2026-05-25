import { ErrorPageWithSentry } from "@/src/components/error-page";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";

export default function AuthError() {
  const router = useRouter();
  const t = useTranslations("auth.error");
  const { error } = router.query;
  const errorMessage = error ? decodeURIComponent(String(error)) : t("message");

  return <ErrorPageWithSentry title={t("title")} message={errorMessage} />;
}
