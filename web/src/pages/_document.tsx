import { Html, Head, Main, NextScript } from "next/document";
import Document from "next/document";
import { defaultLocale, getAppLocale } from "@/src/features/i18n/config";

export default class LangfuseDocument extends Document {
  render() {
    const locale =
      getAppLocale(this.props.__NEXT_DATA__.locale) ?? defaultLocale;

    return (
      <Html lang={locale}>
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
