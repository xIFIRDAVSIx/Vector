"use client";
import { useEffect, useState } from "react";
import s from "./Header.module.css";
const links = [
  ["about", "About"],
  ["departments", "Departments"],
  ["projects", "Projects"],
  ["achievements", "Achievements"],
  ["team", "Team"],
];
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`${s.h} ${scrolled ? s.sc : ""}`}>
      <div className={`wrap ${s.in}`}>
        <a href="#top" className={s.brand} onClick={() => setOpen(false)}>
          <img src="/logo/logo.svg" alt="" width={230} height={70} />
          {/* <span>VECTOR</span> */}
        </a>
        <nav className={`${s.nav} ${open ? s.open : ""}`}>
          {links.map(([id, t]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {t}
            </a>
          ))}
          <a href="#contact" className={s.cta} onClick={() => setOpen(false)}>
            Contact
          </a>
        </nav>
        <button className={s.burger} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <i />
          <i />
        </button>
      </div>
    </header>
  );
}
