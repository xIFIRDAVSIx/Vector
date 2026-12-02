import s from "./Footer.module.css";
const nav = ["about", "departments", "projects", "achievements", "team", "contact"];
export default function Footer() {
  return (
    <footer className={s.f}>
      <div className="wrap">
        <p className={s.word} aria-hidden>
          VECTOR
        </p>
        <div className={s.row}>
          <p>TSTU × VECTOR Robotics Team</p>
          <nav>
            {nav.map((n) => (
              <a key={n} href={`#${n}`}>
                {n}
              </a>
            ))}
          </nav>
          <nav>
            <a href="https://t.me/vector_robotics_tstu" target="_blank" rel="noreferrer">
              Telegram
            </a>
            <a href="https://instagram.com/vector_robotics_tstu" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </nav>
        </div>
        <small>© {new Date().getFullYear()} VECTOR. Engineering the future.</small>
      </div>
    </footer>
  );
}
