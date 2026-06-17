"use client";

import { BrandSpike } from "@/components/BrandSpike";
import { T } from "@/components/T";
import { useLang } from "@/lib/lang-context";

const NAV_LINKS = [
  { href: "#home", th: "หน้าแรก", en: "Home" },
  { href: "#about", th: "เกี่ยวกับเรา", en: "About" },
  { href: "#engineering", th: "วิศวกรรม", en: "Engineering" },
  { href: "#studio", th: "สตูดิโอ", en: "Studio" },
  { href: "#production", th: "โปรดักชั่น", en: "Production" },
  { href: "#partner", th: "พาร์ทเนอร์", en: "Partners" },
  { href: "#contact", th: "ติดต่อ", en: "Contact" },
] as const;

export function Header() {
  const { lang, setLang } = useLang();

  return (
    <header className="top-nav">
      <a href="#home" className="top-nav__brand">
        <BrandSpike />
        <span className="top-nav__logo">IDEAL8</span>
      </a>
      <nav className="top-nav__menu" aria-label="Main navigation">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            <T th={link.th} en={link.en} />
          </a>
        ))}
      </nav>
      <div className="top-nav__actions">
        <div className="lang-toggle">
          <button
            type="button"
            data-lang="th"
            className={lang === "th" ? "active" : undefined}
            onClick={() => setLang("th")}
          >
            TH
          </button>
          <button
            type="button"
            data-lang="en"
            className={lang === "en" ? "active" : undefined}
            onClick={() => setLang("en")}
          >
            EN
          </button>
        </div>
        <a href="tel:+66999989894" className="phone-callout">
          099-9989894
        </a>
        <a href="#contact" className="btn-primary">
          <T th="ติดต่อเรา" en="Contact Us" />
        </a>
      </div>
    </header>
  );
}
