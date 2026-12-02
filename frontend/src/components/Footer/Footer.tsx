import { useTranslations } from "next-intl";
import s from "./Footer.module.css";

const nav = ["about", "departments", "projects", "achievements", "team", "contact"] as const;

export default function Footer() {
  const t = useTranslations("Footer");
  const navT = useTranslations("Header");

  return (
    <footer className={s.f}>
      <div className="wrap">
        <p className={s.word} aria-hidden>
          VECTOR
        </p>

        <div className={s.row}>
          <p>{t("teamLine")}</p>

          <nav className={s.links} aria-label={navT("navigation")}>
            {nav.map((n) => (
              <a key={n} href={`#${n}`}>
                {navT(n)}
              </a>
            ))}
          </nav>

          <nav className={s.socials} aria-label={t("socialMedia")}>
            <a href="https://t.me/vector_robotics_tstu" target="_blank" rel="noreferrer" aria-label="Telegram">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M21.7 2.5 2.8 9.8c-.9.35-.85 1.65.08 1.95l4.65 1.53 1.78 5.58c.28.88 1.43 1.1 2.01.39l2.82-3.42 4.88 3.52c.72.52 1.73.13 1.9-.74L23.1 4c.2-.98-.48-1.86-1.4-1.5Z" />
                <path d="m7.5 13.2 11.1-7.7-7.3 8.1-.45 4.1" />
              </svg>
            </a>

            <a
              href="https://instagram.com/vector_robotics_tstu"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" />
              </svg>
            </a>
          </nav>
        </div>

        <small>{t("copyright", { year: new Date().getFullYear() })}</small>
      </div>
    </footer>
  );
}
