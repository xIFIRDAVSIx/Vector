import Reveal from "../Reveal/Reveal";
import s from "./Team.module.css";
const roles = ["Team Lead", "Mechanical", "Electronics", "Programming", "Design"];
export default function Team() {
  return (
    <section id="team" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">/ 05 — Team</p>
          <h2 className="h2">
            Люди <em>VECTOR</em>
          </h2>
        </Reveal>
        <div className={s.grid}>
          {roles.map((r, i) => (
            <Reveal key={r} delay={i * 70}>
              <article className={s.card}>
                <div className={s.ph}>
                  <svg viewBox="0 0 64 64" aria-hidden>
                    <circle cx="32" cy="24" r="11" />
                    <path d="M10 58c2-14 12-20 22-20s20 6 22 20z" />
                  </svg>
                </div>
                <h3>Имя участника</h3>
                <p>{r}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
