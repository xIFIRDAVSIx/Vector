import Reveal from "../Reveal/Reveal";
import s from "./Projects.module.css";
const slots = [
  [
    "Project 01",
    "Название проекта",
    "Описание появится здесь, когда команда подготовит материалы.",
    ["Stack", "Stack", "Stack"],
  ],
  ["Project 02", "Название проекта", "Место для описания, фотографий и технических деталей.", ["Stack", "Stack"]],
  [
    "Project 03",
    "Название проекта",
    "Место для описания, фотографий и технических деталей.",
    ["Stack", "Stack", "Stack"],
  ],
] as const;
export default function Projects() {
  return (
    <section id="projects" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">/ 03 — Projects</p>
          <h2 className="h2">
            Наши <em>проекты</em>
          </h2>
        </Reveal>
        <div className={s.grid}>
          {slots.map(([k, t, d, tech], i) => (
            <Reveal key={k} delay={i * 90} className={i === 0 ? s.big : ""}>
              <article className={s.card} tabIndex={0}>
                <div className={s.img}>
                  <span>Фото · скоро</span>
                </div>
                <div className={s.body}>
                  <small>{k}</small>
                  <h3>{t}</h3>
                  <p>{d}</p>
                  <ul>
                    {tech.map((x, j) => (
                      <li key={j}>{x}</li>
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
