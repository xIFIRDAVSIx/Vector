import { useTranslations } from "next-intl";
import Reveal from "../Reveal/Reveal";
import s from "./Departments.module.css";

const departments = ["mechanical", "electronics", "programming", "design"] as const;

export default function Departments() {
  const t = useTranslations("Departments");

  return (
    <section id="departments" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="h2">
            {t("titleFirst")} <em>{t("titleSecond")}</em>
          </h2>
        </Reveal>
        <div className={s.rail}>
          {departments.map((key, i) => (
            <Reveal key={key} delay={i * 80} className={s.cell}>
              <article className={s.card}>
                <span className={s.idx}>0{i + 1}</span>
                <h3>{t(`items.${key}.title`)}</h3>
                <p>{t(`items.${key}.description`)}</p>
                <small>{t(`items.${key}.keywords`)}</small>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
