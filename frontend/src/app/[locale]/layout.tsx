import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import "../globals.css";

import "@fontsource-variable/inter";

const metadataByLocale = {
  ru: {
    title: "VECTOR — Робототехническая команда TSTU",
    description: "Студенческая команда TSTU × VECTOR. Проектируем, собираем и программируем роботов.",
  },
  en: {
    title: "VECTOR — TSTU Robotics Team",
    description: "TSTU × VECTOR student robotics team. We design, build and program robots.",
  },
  uz: {
    title: "VECTOR — TSTU robototexnika jamoasi",
    description: "TSTU × VECTOR talabalar jamoasi. Robotlarni loyihalaymiz, yig'amiz va dasturlaymiz.",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  return metadataByLocale[locale as keyof typeof metadataByLocale];
}

export const viewport: Viewport = { themeColor: "#100804" };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={messages}>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
