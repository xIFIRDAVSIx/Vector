import Reveal from "../Reveal/Reveal";
import s from "./Achievements.module.css";
export default function Achievements() {
  return (
    <section id="achievements" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">/ 04 — Achievements</p>
          <h2 className="h2">
            Путь <em>команды</em>
          </h2>
        </Reveal>
        <ol className={s.line}>
          {[1, 2, 3].map((n) => (
            <li key={n}>
              <Reveal delay={n * 80}>
                <span className={s.dot} />
                <small>Год — скоро</small>
                <h3>Соревнование или достижение</h3>
                <p>Здесь появятся реальные результаты, награды и соревнования VECTOR после подтверждения командой.</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
