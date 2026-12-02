import Reveal from "../Reveal/Reveal";
import s from "./About.module.css";
const items = [
  ["01", "Кто мы", "Студенческая команда TSTU, объединённая интересом к робототехнике и инженерному делу."],
  [
    "02",
    "Чем занимаемся",
    "Проектируем механику, разрабатываем электронику и пишем программное обеспечение для роботов.",
  ],
  ["03", "Наши цели", "Участвовать в соревнованиях, вести исследования и растить новое поколение инженеров."],
  [
    "04",
    "Подход и видение",
    "Прототип раньше презентации: быстро проверяем идеи, учимся на ошибках и строим технологии будущего.",
  ],
];
export default function About() {
  return (
    <section id="about" className={s.sec}>
      <div className={`wrap ${s.grid}`}>
        <Reveal>
          <p className="eyebrow">/ 01 — About</p>
          <h2 className="h2">
            Инженерия
            <br />
            <em>без компромиссов</em>
          </h2>
        </Reveal>
        <ol className={s.list}>
          {items.map(([n, t, d], i) => (
            <li key={n}>
              <Reveal delay={i * 90}>
                <span className={s.n}>{n}</span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
