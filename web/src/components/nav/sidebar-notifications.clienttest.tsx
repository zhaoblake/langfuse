import { render, screen } from "@testing-library/react";
import { SidebarNotifications } from "./sidebar-notifications";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "@/src/features/i18n/messages";

vi.mock("../useLocalStorage", () => ({
  __esModule: true,
  default: () => [[], vi.fn()],
}));

describe("SidebarNotifications", () => {
  it("renders the GitHub stars badge with social style query params", () => {
    render(
      <NextIntlClientProvider locale="en" messages={getMessages("en")}>
        <SidebarNotifications />
      </NextIntlClientProvider>,
    );

    const badge = screen.getByAltText("Langfuse GitHub stars");
    const src = badge.getAttribute("src");

    expect(src).toContain("style=social");
    expect(src).not.toContain("&amp;");
  });
});
