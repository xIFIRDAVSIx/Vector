
"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import s from "./Header.module.css";

const links = [
  ["about", "about"],
  ["departments", "departments"],
  ["projects", "projects"],
  ["achievements", "achievements"],
  ["team", "team"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const locale = useLocale();
  const t = useTranslations("Header");

  const pathname = usePathname();
  const router = useRouter();

  // Переключение языка без сброса позиции прокрутки
  const changeLocale = (
    code: (typeof routing.locales)[number]
  ) => {
    if (code === locale) return;

    const currentUrl =
      pathname +
      window.location.search +
      window.location.hash;

    setOpen(false);

    router.replace(currentUrl, {
      locale: code,
      scroll: false,
    });
  };

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);

    f();
    window.addEventListener("scroll", f, { passive: true });

    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`${s.h} ${scrolled ? s.sc : ""}`}>

      {/* LANGUAGE BAR */}
      <div className={s.languageBar}>
        <div className={`wrap ${s.languageBarInner}`}>
          <div
            className={s.languages}
            role="group"
            aria-label={t("language")}
          >
            {routing.locales.map((code) => (
              <a
                key={code}
                href={pathname}
                aria-current={locale === code ? "page" : undefined}
                aria-pressed={locale === code}
                className={
                  locale === code
                    ? s.languageActive
                    : s.language
                }
                onClick={(e) => {
                  e.preventDefault();
                  changeLocale(code);
                }}
              >
                {code.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* MAIN HEADER */}
      <div className={`wrap ${s.in}`}>
        <a
          href="#top"
          className={s.brand}
          onClick={() => setOpen(false)}
        >
          <img
            src="/logo/logo.png"
            alt="TSTU VECTOR"
            width={230}
            height={70}
          />
        </a>

        <nav className={`${s.nav} ${open ? s.open : ""}`}>
          {links.map(([id, key]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setOpen(false)}
            >
              {t(key)}
            </a>
          ))}

          <a
            href="#contact"
            className={s.cta}
            onClick={() => setOpen(false)}
          >
            {t("contact")}
          </a>
        </nav>

        <button
          className={s.burger}
          aria-label={t("menu")}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
