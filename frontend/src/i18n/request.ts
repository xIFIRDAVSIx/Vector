import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";

const messageLoaders = {
  ru: () => import("../../messages/ru.json"),
  en: () => import("../../messages/en.json"),
  uz: () => import("../../messages/uz.json"),
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requestedLocale = await requestLocale;
  const locale = (hasLocale(routing.locales, requestedLocale)
    ? requestedLocale
    : routing.defaultLocale) as (typeof routing.locales)[number];

  return {
    locale,
    messages: (await messageLoaders[locale]()).default,
  };
});
