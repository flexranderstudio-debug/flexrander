"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useLocale } from "./locale-provider";

const navItems = [
  { href: "/", key: "navHome", id: "home" },
  { href: "/about", key: "navAbout", id: "about" },
  { href: "/contact", key: "navContact", id: "contact" },
];

const workCategories = [
  { id: "presentation", key: "navPresentation" },
  { id: "smart-digital-menu", key: "navSmartMenu" },
  { id: "website", key: "navWebsite" },
  { id: "luxury-website", key: "navLuxuryWebsite" },
];

const languages = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
  { code: "ar", label: "AR", name: "العربية" },
];

export default function SiteHeader({ active }) {
  const { locale, setLocale, t } = useLocale();
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isWorkOpen, setIsWorkOpen] = useState(false);
  const currentLanguage = languages.find((language) => language.code === locale);

  return (
    <header className="site-header" data-page={active}>
      <Link href="/" className="site-logo" aria-label={t("studioLogoLabel")}>
        <Image
          src="/fxr-logo.png"
          width={421}
          height={88}
          alt=""
          className="site-logo-image"
          unoptimized
        />
      </Link>

      <nav className="site-nav" aria-label={t("navLabel")}>
        <Link
          href="/"
          className={`site-nav-link${active === "home" ? " is-active" : ""}`}
          aria-current={active === "home" ? "page" : undefined}
        >
          {t("navHome")}
        </Link>
        <div
          className={`work-nav-item${isWorkOpen ? " is-open" : ""}`}
          onMouseEnter={() => setIsWorkOpen(true)}
          onMouseLeave={() => setIsWorkOpen(false)}
          onFocusCapture={() => setIsWorkOpen(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setIsWorkOpen(false);
          }}
        >
          <Link
            href="/work"
            className={`site-nav-link work-nav-link${active === "work" ? " is-active" : ""}`}
            aria-current={active === "work" ? "page" : undefined}
            aria-haspopup="menu"
            aria-expanded={isWorkOpen}
            aria-controls="work-category-menu"
          >
            {t("navWork")}
          </Link>
          <button
            type="button"
            className="work-menu-toggle"
            aria-label={t("navWork")}
            aria-haspopup="menu"
            aria-expanded={isWorkOpen}
            aria-controls="work-category-menu"
            onClick={() => setIsWorkOpen(true)}
            onFocus={() => setIsWorkOpen(true)}
          >
            <span className="work-chevron" aria-hidden="true" />
          </button>
          <span id="work-category-menu" className={`work-menu${isWorkOpen ? " is-open" : ""}`} role="menu" aria-label={t("navWork")}>
            {workCategories.map((category) => (
              <a
                key={category.id}
                href={`/work?category=${category.id}`}
                className="work-menu-link"
                role="menuitem"
                onClick={(event) => {
                  event.preventDefault();
                  window.location.assign(event.currentTarget.href);
                }}
              >
                {t(category.key)}
              </a>
            ))}
          </span>
        </div>
        {navItems.filter((item) => item.id !== "home").map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={`site-nav-link${active === item.id ? " is-active" : ""}`}
            aria-current={active === item.id ? "page" : undefined}
          >
            {t(item.key)}
          </Link>
        ))}
      </nav>

      <div
        className={`language-picker${isLanguageOpen ? " is-open" : ""}`}
        onMouseEnter={() => setIsLanguageOpen(true)}
        onMouseLeave={() => setIsLanguageOpen(false)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setIsLanguageOpen(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setIsLanguageOpen(false);
        }}
      >
        <button
          type="button"
          className="language-trigger"
          aria-label={t("language")}
          aria-haspopup="menu"
          aria-expanded={isLanguageOpen}
          aria-controls="language-menu"
          onClick={() => setIsLanguageOpen((open) => !open)}
        >
          {currentLanguage?.label ?? "EN"}
          <span className="language-chevron" aria-hidden="true" />
        </button>
        <div id="language-menu" className="language-menu" role="menu" aria-label={t("language")}>
          {languages.map((language) => (
            <button
              key={language.code}
              type="button"
              role="menuitemradio"
              aria-checked={locale === language.code}
              className="language-option"
              onClick={() => {
                setLocale(language.code);
                setIsLanguageOpen(false);
              }}
            >
              <span>{language.name}</span>
              <span className="language-option-code">{language.label}</span>
            </button>
          ))}
        </div>
      </div>

    </header>
  );
}