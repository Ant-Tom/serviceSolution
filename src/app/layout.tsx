import type { Metadata, Viewport } from "next";
import { Geologica, Golos_Text } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ThemeProvider } from "@/components/theme-provider";
import { company } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import "./globals.css";

const geologica = Geologica({
  variable: "--font-geologica",
  subsets: ["latin", "cyrillic"],
  // Без weight подключается вариативный шрифт: один файл на все начертания
});

const golos = Golos_Text({
  variable: "--font-golos",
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
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1524" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: next-themes ставит класс темы до гидрации, чтобы страница не мигала
    <html lang="ru" data-scroll-behavior="smooth" suppressHydrationWarning className={`${geologica.variable} ${golos.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Перейти к содержимому
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
