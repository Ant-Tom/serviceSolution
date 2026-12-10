import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { company } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.fullName} — ИТ-инфраструктура и системы безопасности в Казани`,
    template: `%s — ${company.fullName}`,
  },
  description: company.tagline,
  applicationName: company.fullName,
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName: company.fullName,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Коды подтверждения из Яндекс.Вебмастера и Google Search Console
  verification: {
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#14232b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${onest.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
