"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Nav.module.css";

type NavLink = { id: string; label: string };

const homeLinks: NavLink[] = [
  { id: "sobre-mi", label: "Sobre mí" },
  { id: "servicios", label: "Servicios" },
  { id: "contacto", label: "Contacto" },
];

type Props = {
  /** Secciones de la página actual (anclas por id). */
  links?: NavLink[];
  /** Enlaces a otras páginas, a la derecha de las secciones. */
  pages?: { href: string; label: string }[];
};

const defaultPages = [
  { href: "/proyectos", label: "Proyectos" },
  { href: "/servicios", label: "Webs para negocios" },
];

export default function Nav({ links = homeLinks, pages = defaultPages }: Props) {
  const pathname = usePathname();
  const [active, setActive] = useState(links[0]?.id ?? "");
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");

    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, [links]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <header className={`${styles.nav} ${scrolled ? styles.scrolled : ""}`}>
      <Link href="/" className={styles.mark} aria-label="JHONDESER, inicio">
        JHONDESER
      </Link>
      <nav className={styles.links} aria-label="Secciones">
        {links.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? styles.active : ""}>
            {l.label}
          </a>
        ))}
        {pages.map((pg, i) => (
          <Link
            key={pg.href}
            href={pg.href}
            className={`${styles.page} ${i === 0 && links.length > 0 ? styles.firstPage : ""} ${pathname === pg.href ? styles.active : ""}`}
          >
            {pg.label}
          </Link>
        ))}
      </nav>
      <button className={styles.theme} onClick={toggleTheme} aria-label="Cambiar tema">
        <span className={styles.dot} aria-hidden />
        {theme === "dark" ? "Noche" : "Día"}
      </button>
    </header>
  );
}
