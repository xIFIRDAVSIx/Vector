import Reveal from "../Reveal/Reveal";
import s from "./Team.module.css";

const members = [
  { name: "Aziz", role: "Team Lead", photo: "/team/aziz.jpg"},
  { name: "Ramzan", role: "Engineer" },
  { name: "Ismail", role: "Programming" },
  { name: "Behruz", role: "Programming" },
  { name: "Amir", role: "Engineer" },
  { name: "Firdavs", role: "Programming" },
];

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
          {members.map((member, i) => (
            <Reveal key={member.name} delay={i * 70}>
              <article className={s.card}>
                <div className={s.ph}>
                  <img src={member.photo} alt={member.name} />
                </div>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
