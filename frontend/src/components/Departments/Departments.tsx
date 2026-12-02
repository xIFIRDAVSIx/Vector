import Reveal from "../Reveal/Reveal";
import s from "./Departments.module.css";
const d = [
  ["Mechanical Engineering", "Конструкции, приводы, шасси и манипуляторы.", "CAD · Kinematics · Manufacturing"],
  ["Electronics", "Схемы, печатные платы, питание и датчики.", "PCB · Sensors · Power"],
  ["Programming", "Управление, навигация и компьютерное зрение.", "Firmware · Control · Vision"],
  ["Design & Prototyping", "Быстрые прототипы, 3D-печать и визуальная идентичность.", "3D Print · Prototyping · Brand"],
];
export default function Departments() {
  return (
    <section id="departments" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">/ 02 — Departments</p>
          <h2 className="h2">
            Четыре <em>направления</em>
          </h2>
        </Reveal>
        <div className={s.rail}>
          {d.map(([t, p, k], i) => (
            <Reveal key={t} delay={i * 80} className={s.cell}>
              <article className={s.card}>
                <span className={s.idx}>0{i + 1}</span>
                <h3>{t}</h3>
                <p>{p}</p>
                <small>{k}</small>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
