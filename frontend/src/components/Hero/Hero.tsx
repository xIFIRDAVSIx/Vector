"use client";
import { useEffect, useRef } from "react";
import s from "./Hero.module.css";
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--y", String(Math.min(window.scrollY, 800))));
    };
    window.addEventListener("scroll", f, { passive: true });
    return () => {
      window.removeEventListener("scroll", f);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <section id="top" ref={ref} className={s.hero}>
      <div className={`wrap ${s.in}`}>
        <p className={`eyebrow ${s.kicker}`}>TSTU × VECTOR / Robotics Team</p>
        <h1 className={s.title} aria-label="VECTOR">
          {"VECTOR".split("").map((c, i) => (
            <span key={i} style={{ animationDelay: `${i * 90}ms` }}>
              {c}
            </span>
          ))}
        </h1>
        <div className={s.row}>
          <p className={s.tag}>
            ROBOTICS TEAM<b>ENGINEERING THE FUTURE</b>
          </p>
          <p className={s.desc}>
            Мы проектируем, собираем и программируем роботов — от первого эскиза до выхода на соревнования. Механика,
            электроника и код в одной команде.
          </p>
        </div>
        <div className={s.btns}>
          <a href="#about" className={s.b1}>
            About
          </a>
          <a href="#projects" className={s.b2}>
            Projects
          </a>
        </div>
        <span className={s.chev} aria-hidden />
      </div>
      <span className={s.slash} aria-hidden />
    </section>
  );
}
