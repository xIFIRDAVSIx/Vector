"use client";

import { useState, type FormEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import emailjs from "@emailjs/browser";
import Reveal from "../Reveal/Reveal";
import s from "./Contact.module.css";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const locale = useLocale();
  const t = useTranslations("Contact");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    setSending(true);
    setSent(false);
    setError(false);

    const f = new FormData(form);
    const dateLocale = locale === "uz" ? "uz-UZ" : locale === "en" ? "en-US" : "ru-RU";

    try {
      await emailjs.send(
        "service_vector",
        "template_vector",
        {
          name: String(f.get("name")),
          email: String(f.get("email")),
          message: String(f.get("msg")),
          time: new Date().toLocaleString(dateLocale),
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
          <p className="eyebrow">{t("eyebrow")}</p>

          <h2 className="h2">
            {t("titleFirst")} <em>{t("titleSecond")}</em>
          </h2>

          <ul className={s.info}>
            <li>
              <small>{t("email")}</small>
              <a href="mailto:zarifboevfirdavs@gmail.com">vector_robotics_tstu@gmail.com</a>
            </li>

            <li>
              <small>{t("telegram")}</small>
              <a href="https://t.me/vector_robotics_tstu" target="_blank" rel="noreferrer">
                @vector_robotics_tstu
              </a>
            </li>

            <li>
              <small>{t("instagram")}</small>
              <a href="https://instagram.com/vector_robotics_tstu" target="_blank" rel="noreferrer">
                @vector_robotics_tstu
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className={s.form} onSubmit={submit}>
            <label>
              {t("name")}
              <input name="name" required autoComplete="name" />
            </label>

            <label>
              {t("email")}
              <input name="email" type="email" required autoComplete="email" />
            </label>

            <label>
              {t("message")}
              <textarea name="msg" rows={5} required />
            </label>

            <button type="submit" disabled={sending}>
              {sending ? t("sending") : t("send")}
            </button>

            {sent && (
              <p className={s.ok} role="status">
                {t("sent")}
              </p>
            )}

            {error && <p role="alert">{t("error")}</p>}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
