import { useTranslations } from "next-intl";
import Reveal from "../Reveal/Reveal";
import s from "./Achievements.module.css";

export default function Achievements() {
  const t = useTranslations("Achievements");

  return (
    <section id="achievements" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="h2">
            {t("titleFirst")} <em>{t("titleSecond")}</em>
          </h2>
        </Reveal>
        <ol className={s.line}>
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <Reveal delay={n * 80}>
                <span className={s.dot} />
                <small>{t("yearSoon")}</small>
                <h3>{t("placeholderTitle")}</h3>
                <p>{t("placeholderDescription")}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
