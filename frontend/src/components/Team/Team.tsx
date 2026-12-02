import { useTranslations } from "next-intl";
import Reveal from "../Reveal/Reveal";
import s from "./Team.module.css";

type Role = "lead" | "engineer" | "programming";
const members: { name: string; role: Role; photo?: string }[] = [
  { name: "Aziz", role: "lead", photo: "/team/aziz.jpg" },
  { name: "Ramzan", role: "engineer" },
  { name: "Ismail", role: "programming" },
  { name: "Behruz", role: "programming" },
  { name: "Amir", role: "engineer" },
  { name: "Firdavs", role: "programming" },
];

export default function Team() {
  const t = useTranslations("Team");

  return (
    <section id="team" className={s.sec}>
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{t("eyebrow")}</p>
          <h2 className="h2">
            {t("titleFirst")} <em>{t("titleSecond")}</em>
          </h2>
        </Reveal>
        <div className={s.grid}>
          {members.map((member, i) => (
            <Reveal key={member.name} delay={i * 70}>
              <article className={s.card}>
                <div className={s.ph}>
                  {member.photo ? <img src={member.photo} alt={member.name} /> : null}
                </div>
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
