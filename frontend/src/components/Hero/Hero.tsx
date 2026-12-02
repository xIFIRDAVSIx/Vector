"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import s from "./Hero.module.css";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const t = useTranslations("Hero");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--y", String(Math.min(window.scrollY, 800))));
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => {
      window.removeEventListener("scroll", f);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" ref={ref} className={s.hero}>
      <div className={`wrap ${s.in}`}>
        <p className={`eyebrow ${s.kicker}`}>{t("kicker")}</p>
        <h1 className={s.title} aria-label="VECTOR">
          {"VECTOR".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${i * 90}ms` }}>
              {c}
            </span>
          ))}
        </h1>
        <div className={s.row}>
          <p className={s.tag}>
            {t("tag")}<b>{t("slogan")}</b>
          </p>
          <p className={s.desc}>{t("description")}</p>
        </div>
        <div className={s.btns}>
          <a href="#about" className={s.b1}>
            {t("aboutButton")}
          </a>
          <a href="#projects" className={s.b2}>
            {t("projectsButton")}
          </a>

          <div className={s.socials}>
            <a
              href="https://instagram.com/vector_robotics_tstu"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
            <a
              href="https://t.me/vector_robotics_tstu"
              target="_blank"
              rel="noreferrer"
              aria-label="Telegram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 2 2 10l7 3 3 9 4-6 6-14Z" />
                <path d="m9 13 13-11" />
              </svg>
            </a>
          </div>
        </div>
        <span className={s.chev} aria-hidden />
      </div>
      <span className={s.slash} aria-hidden />
    </section>
  );
}
