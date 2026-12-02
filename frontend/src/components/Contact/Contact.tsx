"use client";

import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "../Reveal/Reveal";
import s from "./Contact.module.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = e.currentTarget;

    setSending(true);
    setSent(false);
    setError(false);

    const f = new FormData(form);

    try {
      await emailjs.send(
        "service_vector",
        "template_vector",
        {
          name: String(f.get("name")),
          email: String(f.get("email")),
          message: String(f.get("msg")),
          time: new Date().toLocaleString("ru-RU"),
        },
        {
          publicKey: "eoXTWXxH_RH-bozIM",
        },
      );

      setSent(true);
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setError(true);
    } finally {
      setSending(false);
    }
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
              <a href="mailto:zarifboevfirdavs@gmail.com">zarifboevfirdavs@gmail.com</a>
            </li>

            <li>
              <small>Telegram</small>
              <a href="https://t.me/vector_robotics_tstu" target="_blank" rel="noreferrer">
                @vector_robotics_tstu
              </a>
            </li>

            <li>
              <small>Instagram</small>
              <a href="https://instagram.com/vector_robotics_tstu" target="_blank" rel="noreferrer">
                @vector_robotics_tstu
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

            <button type="submit" disabled={sending}>
              {sending ? "Отправка..." : "Отправить"}
            </button>

            {sent && (
              <p className={s.ok} role="status">
                Сообщение успешно отправлено!
              </p>
            )}

            {error && <p role="alert">Ошибка отправки. Попробуйте ещё раз.</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
