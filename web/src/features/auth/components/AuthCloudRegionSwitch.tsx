import { env } from "@/src/env.mjs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/components/ui/select";
import { usePostHogClientCapture } from "@/src/features/posthog-analytics/usePostHogClientCapture";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/components/ui/dialog";
import { useLangfuseCloudRegion } from "@/src/features/organizations/hooks";
import { getAvailableCloudRegionOptions } from "@/src/features/organizations/cloudRegions";
import { useTranslations } from "next-intl";

export function CloudRegionSwitch({
  isSignUpPage,
}: {
  isSignUpPage?: boolean;
}) {
  const capture = usePostHogClientCapture();
  const { isLangfuseCloud, region: cloudRegion } = useLangfuseCloudRegion();
  const t = useTranslations("auth.cloudRegion");
  const regions = getAvailableCloudRegionOptions(
    env.NEXT_PUBLIC_LANGFUSE_CLOUD_REGION ?? cloudRegion,
  );

  if (!isLangfuseCloud) return null;

  const currentRegion = regions.find((region) => region.name === cloudRegion);

  return (
    <div className="bg-card mt-8 -mb-10 rounded-lg px-6 py-6 text-sm sm:mx-auto sm:w-full sm:max-w-[480px] sm:rounded-lg sm:px-10">
      <div className="flex w-full flex-col gap-2">
        <div>
          <span className="text-sm leading-none font-medium">
            {t("dataRegion")}
            <DataRegionInfo />
          </span>
          {isSignUpPage && cloudRegion === "HIPAA" ? (
            <p className="text-muted-foreground text-xs">{t("hipaaNoDemo")}</p>
          ) : null}
        </div>
        <Select
          value={currentRegion?.name}
          onValueChange={(value) => {
            const region = regions.find((region) => region.name === value);
            if (!region) return;
            capture(
              "sign_in:cloud_region_switch",
              {
                region: region.name,
              },
              {
                send_instantly: true,
              },
            );
            if (region.hostname) {
              window.location.hostname = region.hostname;
            }
          }}
        >
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {regions.map((region) => (
              <SelectItem key={region.name} value={region.name}>
                <span className="mr-2 text-xl leading-none">{region.flag}</span>
                {region.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {cloudRegion === "HIPAA" && (
          <div className="bg-muted/50 text-muted-foreground mt-2 rounded-md p-3 text-xs">
            <p>
              {t("hipaaBaa")}{" "}
              <a
                href="https://langfuse.com/security/hipaa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-accent hover:text-hover-primary-accent underline"
              >
                {t("hipaaLearnMore")} →
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

const DataRegionInfo = () => {
  const t = useTranslations("auth.cloudRegion");

  return (
    <Dialog>
      <DialogTrigger asChild>
        <a
          href="#"
          className="text-primary-accent hover:text-hover-primary-accent ml-1 text-xs"
          title={t("whatIsThis")}
          tabIndex={-1}
        >
          {t("whatIsThis")}
        </a>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("dialogTitle")}</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <DialogDescription className="flex flex-col gap-2">
            <p>{t("available")}</p>
            <ul className="list-disc pl-5">
              <li>US: Oregon (AWS us-west-2)</li>
              <li>EU: Ireland (AWS eu-west-1)</li>
              <li>JP: Tokyo (AWS ap-northeast-1)</li>
              <li>{t("hipaaRegion")}</li>
            </ul>
            <p>{t("separated")}</p>
            <p>{t("multiple")}</p>
            <p>
              {t.rich("learnMore", {
                dataRegions: (chunks) => (
                  <a
                    href="https://langfuse.com/security/data-regions"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-accent underline"
                  >
                    {chunks}
                  </a>
                ),
                dataSecurity: (chunks) => (
                  <a
                    href="https://langfuse.com/docs/data-security-privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-accent underline"
                  >
                    {chunks}
                  </a>
                ),
              })}
            </p>
          </DialogDescription>
        </DialogBody>
      </DialogContent>
    </Dialog>
  );
};
