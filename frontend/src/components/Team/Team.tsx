import { useTranslations } from "next-intl";
import Reveal from "../Reveal/Reveal";
import s from "./Team.module.css";

type Role = "mentor" | "lead" | "engineer" | "programming" | "smm";
const members: { name: string; role: Role; photo?: string }[] = [
  { name: "Hasan Aka", role: "mentor", photo: "/team/hasan.jpg" },
  { name: "Aziz", role: "lead", photo: "/team/aziz.jpg" },
  { name: "Ramzan", role: "engineer" },
  { name: "Ismail", role: "programming" },
  { name: "Behruz", role: "programming" },
  { name: "Gulrukhbegim", role: "smm" },
  { name: "Amir", role: "engineer" },
  { name: "Firdavs", role: "engineer" },
];

export default function Team() {
  const t = useTranslations("Team");

  return (
    <section id="team" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="h2">
            {t("titleFirst")} <em className={s.brand}>{t("titleSecond")}</em>
          </h2>
        </Reveal>
        <div className={s.grid}>
          {members.map((member, i) => (
            <Reveal key={member.name} delay={i * 70}>
              <article className={s.card}>
                <div className={s.ph}>{member.photo ? <img src={member.photo} alt={member.name} /> : null}</div>
                <h3>{member.name}</h3>
                <p>{t(`roles.${member.role}`)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
