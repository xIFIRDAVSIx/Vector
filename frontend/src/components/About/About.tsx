import { useTranslations } from "next-intl";
import Reveal from "../Reveal/Reveal";
import s from "./About.module.css";

const items = ["who", "work", "goals", "approach"] as const;

export default function About() {
  const t = useTranslations("About");

  return (
    <section id="about" className={s.sec}>
      <div className={`wrap ${s.grid}`}>
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="h2">
            {t("titleFirst")}
            <br />
            <em>{t("titleSecond")}</em>
          </h2>
        </Reveal>
        <ol className={s.list}>
          {items.map((item, i) => (
            <li key={item}>
              <Reveal delay={i * 90}>
                <span className={s.n}>0{i + 1}</span>
                <div>
                  <h3>{t(`items.${item}.title`)}</h3>
                  <p>{t(`items.${item}.description`)}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
