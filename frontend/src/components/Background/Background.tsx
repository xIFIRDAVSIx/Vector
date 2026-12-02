import s from "./Background.module.css";
export default function Background() {
  return (
    <div className={s.bg} aria-hidden>
      <i className={s.glow} />
      <i className={s.grid} />
    </div>
  );
}
