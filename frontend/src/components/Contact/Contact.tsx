"use client";
import { useState, type FormEvent } from "react";
import Reveal from "../Reveal/Reveal";
import s from "./Contact.module.css";
export default function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = `От: ${f.get("name")} <${f.get("email")}>\n\n${f.get("msg")}`;
    window.location.href = `mailto:vector@example.com?subject=${encodeURIComponent("VECTOR — сообщение с сайта")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <section id="contact" className={s.sec}>
      <div className={`wrap ${s.grid}`}>
        <Reveal>
          <p className="eyebrow">/ 06 — Contact</p>
          <h2 className="h2">
            Свяжитесь <em>с нами</em>
          </h2>
          <ul className={s.info}>
            <li>
              <small>Email</small>
              <a href="mailto:vector@example.com">vector@example.com</a>
            </li>
            <li>
              <small>Telegram</small>
              <a href="https://t.me/" target="_blank" rel="noreferrer">
                @vector_team
              </a>
            </li>
            <li>
              <small>Instagram</small>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer">
                @vector_team
              </a>
            </li>
          </ul>
        </Reveal>
        <Reveal delay={120}>
          <form className={s.form} onSubmit={submit}>
            <label>
              Имя
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" />
            </label>
            <label>
              Сообщение
              <textarea name="msg" rows={5} required />
            </label>
            <button type="submit">Отправить</button>
            {sent && (
              <p className={s.ok} role="status">
                Открываем почтовый клиент…
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
