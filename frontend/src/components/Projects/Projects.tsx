import { useTranslations } from "next-intl";
import Reveal from "../Reveal/Reveal";
import s from "./Projects.module.css";

const projects = ["one", "two", "three"] as const;
const technologies = [["Stack", "Stack", "Stack"], ["Stack", "Stack"], ["Stack", "Stack", "Stack"]];

export default function Projects() {
  const t = useTranslations("Projects");

  return (
    <section id="projects" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="h2">
            {t("titleFirst")} <em>{t("titleSecond")}</em>
          </h2>
        </Reveal>
        <div className={s.grid}>
          {projects.map((project, i) => (
            <Reveal key={project} delay={i * 90} className={i === 0 ? s.big : ""}>
              <article className={s.card} tabIndex={0}>
                <div className={s.img}>
                  <span>{t("imageSoon")}</span>
                </div>
                <div className={s.body}>
                  <small>{t("projectLabel", { number: `0${i + 1}` })}</small>
                  <h3>{t(`items.${project}.title`)}</h3>
                  <p>{t(`items.${project}.description`)}</p>
                  <ul>
                    {technologies[i].map((technology, j) => (
                      <li key={j}>{technology}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
