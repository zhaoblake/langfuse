/**
 * Unauthenticated layout variant
 * Used for sign-in, sign-up, and other auth pages
 * Minimal layout with no sidebar or navigation
 */

import type { PropsWithChildren } from "react";
import { SidebarProvider } from "@/src/components/ui/sidebar";
import { LanguageSwitcher } from "@/src/features/i18n/LanguageSwitcher";

export function UnauthenticatedLayout({ children }: PropsWithChildren) {
  return (
    <SidebarProvider className="bg-primary-foreground flex min-h-dvh flex-col">
      <div className="top-banner-offset sticky z-50 flex justify-end px-4 pt-4 sm:px-6 lg:px-8">
        <LanguageSwitcher className="bg-background rounded-md border px-2 py-1 shadow-sm" />
      </div>
      <main className="flex min-h-0 w-full flex-1 overflow-y-auto px-4 pt-2 pb-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </SidebarProvider>
  );
}
