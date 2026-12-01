"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import SiteHeader from "../site-header";
import { useLocale } from "../locale-provider";
import { countriesData, filterCountries, getLocalizedCountries } from "../country-data";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mnpnlqba";
const defaultCountry = countriesData.find((country) => country.countryCode === "US");

const contactDetails = [
  {
    icon: "email",
    labelKey: "emailLabel",
    value: "flexranderstudio@gmail.com",
    href: "mailto:flexranderstudio@gmail.com?subject=Studio%20Inquiry",
  },
  {
    icon: "whatsapp",
    labelKey: "whatsappLabel",
    value: "+20 1017799246",
    href: "https://wa.me/201017799246?text=Hello%20Flexrender%20Studio",
    target: "_blank",
  },
];

function ContactIcon({ type }) {
  return (
    <svg className={`contact-icon${type === "whatsapp" ? " contact-icon-whatsapp" : ""}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {type === "email" ? (
        <>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="m4 7 8 6 8-6" />
        </>
      ) : type === "whatsapp" ? (
        <>
          <path d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3.5 20l1.2-4.4a8.2 8.2 0 1 1 15.5-3.9Z" />
          <path d="M8.2 8.1c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.3.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.6 1 1.4 1.7 2.4 2.2.3.1.5.1.6-.1l.8-.9c.2-.2.4-.2.7-.1l1.5.7c.3.1.4.3.4.5 0 .3-.2 1.2-.8 1.6-.5.4-1.1.6-1.8.4-1.1-.3-2.5-.9-3.9-2.2-1.1-1-2-2.4-2.2-3.3-.3-.8 0-1.6.6-2.3Z" />
        </>
      ) : type === "tiktok" ? (
        <path d="M19.2 8.4a6.1 6.1 0 0 1-3.8-1.3v7.1a5.2 5.2 0 1 1-4.5-5.2v3.5a1.8 1.8 0 1 0 1.1 1.7V3.5h3.4c.1 2.1 1.8 3.8 3.8 4v.9Z" fill="currentColor" stroke="none" />
      ) : type === "globe" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3c2.4 2.5 3.5 5.5 3.5 9S14.4 18.5 12 21c-2.4-2.5-3.5-5.5-3.5-9S9.6 5.5 12 3Z" />
        </>
      ) : type === "instagram" ? (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.8" r=".8" fill="currentColor" stroke="none" />
        </>
      ) : type === "linkedin" ? (
        <>
          <path d="M5 9v10M5 5.5v.1M10 19v-6a4 4 0 0 1 8 0v6M10 10v9" />
          <circle cx="5" cy="5.5" r="1" fill="currentColor" stroke="none" />
        </>
      ) : (
        <path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3L12 14.8 6.1 21H3l7.3-8.4L2.8 3h6.5l4.4 5.8L18.9 3Zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19Z" fill="currentColor" stroke="none" />
      )}
    </svg>
  );
}

const socialLinks = [
  { name: "TikTok", type: "tiktok", href: "https://tiktok.com/@flexrander" },
  { name: "Instagram", type: "instagram", href: "https://www.instagram.com/flexrander.studio/" },
  { name: "LinkedIn", type: "linkedin", href: "https://www.linkedin.com/in/flex-rander-937a4443b" },
  { name: "X (Twitter)", type: "x", href: "https://x.com/flexrander" },
];

export default function ContactPage() {
  const { locale, t } = useLocale();
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [whatsappCode, setWhatsappCode] = useState(defaultCountry?.code || "+1");
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchCountry, setSearchCountry] = useState("");
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [pendingFormData, setPendingFormData] = useState(null);
  const formRef = useRef(null);
  const dropdownRef = useRef(null);
  const localizedCountries = useMemo(() => getLocalizedCountries(locale), [locale]);
  const filteredCountries = useMemo(
    () => filterCountries(localizedCountries, searchCountry),
    [localizedCountries, searchCountry],
  );

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) setIsDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      setError(t("secureError"));
      return;
    }

    setPendingFormData(new FormData(event.currentTarget));
    setIsConfirmOpen(true);
  };

  const handleConfirmedSubmit = async () => {
    if (!pendingFormData) return;
    setIsConfirmOpen(false);
    setStatus("sending");

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: pendingFormData,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Form submission failed");
      formRef.current?.reset();
      setName("");
      setWhatsappNumber("");
      setPendingFormData(null);
      setStatus("success");
    } catch {
      setStatus("error");
      setError(t("contactError"));
    }
  };

  return (
    <div className="contact-page">
      <SiteHeader active="contact" />

      <main className="contact-content">
        <section className="contact-intro">
          <h1>{t("contactPageTitle")}</h1>
          <p>{t("contactPageTagline")}</p>
        </section>

        <section className="contact-grid">
          <div className="contact-details">
            <div className="details-list">
              {contactDetails.map(({ icon, labelKey, value, valueKey, href, target }) => (
                <div className="detail-row" key={labelKey}>
                  {href ? (
                    <a href={href} className="contact-link" aria-label={`${t(labelKey)}: ${value}`} target={target} rel={target === "_blank" ? "noopener noreferrer" : undefined}>
                      <ContactIcon type={icon} />
                      <span className="contact-value">{value}</span>
                    </a>
                  ) : (
                    <>
                      <span className="detail-label">{t(labelKey)}</span>
                      <span>{t(valueKey)}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
            <nav className="contact-socials" aria-label={t("socialLinks")}>
              {socialLinks.map(({ name, type, href }) => (
                <a key={type} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${t("followUsOn")} ${name}`} title={name}>
                  <ContactIcon type={type} />
                </a>
              ))}
            </nav>
          </div>

          <div className="inquiry-form-wrap">
            {status === "success" ? (
              <div className="success-message">
                <span className="success-mark">01</span>
                <h2>{t("thankYou")}</h2>
                <p>{t("sentNote")}</p>
                <button type="button" onClick={() => setStatus("idle")}>{t("sendAnother")} <span>→</span></button>
              </div>
            ) : (
              <form ref={formRef} className="inquiry-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="name">{t("nameLabel")}</label>
                  <input id="name" name="name" type="text" autoComplete="name" placeholder={t("namePlaceholder")} pattern="[\p{L}\s]+" title={t("formNameError")} value={name} onChange={(event) => setName(event.target.value.replace(/[^\p{L}\s]/gu, ""))} required />
                </div>
                <div className="form-field">
                  <label htmlFor="email">{t("emailAddress")}</label>
                  <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
                </div>
                <div className="form-field">
                  <label htmlFor="whatsapp">{t("whatsappNumber")}</label>
                  <div className="contact-phone-field">
                    <div className="contact-country-dropdown" ref={dropdownRef}>
                      <button type="button" className="contact-country-trigger" aria-label={`${t("chooseCallingCode")}, ${whatsappCode}`} aria-haspopup="listbox" aria-expanded={isDropdownOpen} onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
                        {selectedCountry?.flag ? <span>{selectedCountry.flag}</span> : <ContactIcon type="globe" />}
                        <span className="contact-country-code">{whatsappCode}</span>
                        <span className="contact-country-arrow">{isDropdownOpen ? "▾" : "▴"}</span>
                      </button>
                      {isDropdownOpen && (
                        <div className="contact-country-menu">
                          <div className="contact-country-search">
                            <svg className="contact-search-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                              <circle cx="8.75" cy="8.75" r="5.75" />
                              <path d="m13 13 4 4" />
                            </svg>
                            <input type="search" aria-label={t("searchCountry")} placeholder={t("searchCountry")} value={searchCountry} onChange={(event) => setSearchCountry(event.target.value)} />
                          </div>
                          <div className="contact-country-options" role="listbox" aria-label={t("searchCountry")}>
                            {filteredCountries.length ? filteredCountries.map((country) => (
                                <button key={`${country.countryCode}-${country.code}`} type="button" role="option" aria-selected={selectedCountry?.countryCode === country.countryCode} onClick={() => { setWhatsappCode(country.code); setSelectedCountry(country); setIsDropdownOpen(false); setSearchCountry(""); }}>
                                  <span>{country.flag}</span><span>{country.displayName}</span><span>{country.code}</span>
                                </button>
                              )) : <p className="contact-country-empty" role="status">{t("noCountries")}</p>}
                          </div>
                        </div>
                      )}
                    </div>
                    <input type="hidden" name="whatsappCountryCode" value={whatsappCode} />
                    <input type="hidden" name="whatsappInternational" value={`${whatsappCode} ${whatsappNumber}`} />
                    <input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel-national" inputMode="numeric" minLength={7} maxLength={15} placeholder="500000000" pattern="[0-9]{7,15}" title={t("phoneError")} className="phone-number-input" value={whatsappNumber} onChange={(event) => setWhatsappNumber(event.target.value.replace(/\D/g, "").slice(0, 15))} required />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="message">{t("messageLabel")}</label>
                  <textarea id="message" name="message" rows="5" placeholder={t("messagePlaceholder")} required />
                </div>
                {error && <p className="form-error" role="alert">{error}</p>}
                <button className="submit-button" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? t("sending") : t("sendNote")} <span>→</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="minimal-footer contact-footer">
        <p>&copy; {new Date().getFullYear()} FLEXRENDER STUDIO. {t("footerRights")}</p>
        <Link href="/" className="footer-link">{t("backHome")} <span>↑</span></Link>
      </footer>

      {isConfirmOpen && (
        <div className="contact-confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="contact-confirm-title">
          <div className="contact-confirm-dialog">
            <span className="confirm-index">03 / {t("confirmSend")}</span>
            <h2 id="contact-confirm-title">{t("contactConfirm")}</h2>
            <p>{t("contactConfirmBody")}</p>
            <div className="confirm-actions">
              <button type="button" onClick={() => { setIsConfirmOpen(false); setPendingFormData(null); }}>{t("cancel")}</button>
              <button type="button" onClick={handleConfirmedSubmit}>{t("confirmSend")} <span>→</span></button>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        .contact-page { min-height: 100vh; background: #111318; color: #f5f5f3; font-family: var(--font-playfair), serif; -webkit-font-smoothing: antialiased; }
        .contact-page .site-header { grid-template-columns: 1fr auto; grid-template-rows: auto auto; row-gap: 1.5rem; padding: 2.4rem clamp(1.5rem, 5.8vw, 3.5rem); }
        .contact-page .site-logo { grid-column: 1; grid-row: 1; }
        .contact-page .language-picker { grid-column: 2; grid-row: 1; }
        .contact-page .site-nav { grid-column: 1 / -1; grid-row: 2; justify-content: center; gap: clamp(1.5rem, 5.5vw, 3rem); padding-top: 0; }
        .contact-page .site-nav-link { font-size: clamp(.9rem, 3vw, 1.25rem); font-weight: 400; letter-spacing: 0; }
        .contact-content { max-width: 1440px; margin: 0 auto; padding: 0 clamp(1.25rem, 5vw, 5rem) 8rem; }
        .contact-intro { min-height: 760px; display: flex; flex-direction: column; align-items: center; padding-top: clamp(21rem, 45vw, 23rem); text-align: center; }
        .contact-intro h1 { margin: 0; color: #f5f5f3; font-size: clamp(3.75rem, 9.5vw, 5rem); font-weight: 400; letter-spacing: -.055em; line-height: 1; }
        .contact-intro > p { max-width: 100%; margin: clamp(7rem, 18vw, 9rem) 0 0; color: #f5f5f3; font-size: clamp(1.25rem, 4vw, 1.8rem); font-style: italic; font-weight: 400; line-height: 1.4; text-transform: uppercase; }
        .contact-grid { display: grid; grid-template-columns: minmax(260px, .85fr) minmax(360px, 1.15fr); gap: clamp(3rem, 9vw, 8rem); max-width: 1120px; margin: 0 auto; padding-top: 2rem; }
        .contact-details { display: flex; flex-direction: column; align-items: flex-start; gap: 3.5rem; padding-top: .5rem; }
        .details-list { display: flex; flex-direction: column; align-items: flex-start; gap: 2.5rem; }
        .detail-row { display: flex; flex-direction: column; gap: 10px; }
        .detail-label { color: #8e8e93; font-family: var(--font-montserrat), sans-serif; font-size: .65rem; letter-spacing: 3px; }
        .detail-row > span:last-child { color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .9rem; }
        .contact-link { display: grid; grid-template-columns: 32px minmax(0, 1fr); gap: 1rem; align-items: center; color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: clamp(.85rem, 1.4vw, 1rem); text-decoration: none; transition: color .3s ease; }
        .contact-icon { display: block; width: 32px; height: 32px; fill: none; stroke: currentColor; stroke-linecap: round; stroke-linejoin: round; stroke-width: 1.6; }
        .contact-icon-whatsapp { stroke-width: 1.3; }
        .contact-link:hover { color: #a7a9af; }
        .contact-value { min-width: 0; overflow-wrap: anywhere; }
        .contact-socials { display: flex; align-items: center; gap: 1rem; }
        .contact-socials a { display: grid; width: 46px; height: 46px; place-items: center; border: 1px solid rgba(245,245,243,.22); border-radius: 50%; color: #f5f5f3; transition: color .25s ease, background .25s ease, border-color .25s ease, transform .25s ease; }
        .contact-socials a .contact-icon { width: 19px; height: 19px; }
        .contact-socials a:hover { transform: translateY(-3px); border-color: #f5f5f3; background: #f5f5f3; color: #111318; }
        .contact-socials a:focus-visible, .contact-link:focus-visible { outline: 2px solid #f5f5f3; outline-offset: 4px; }
        .inquiry-form { display: grid; gap: 2rem; width: 100%; }
        .form-field { position: relative; display: grid; gap: 0; padding-top: 20px; }
        .form-field label { position: absolute; z-index: 1; top: 32px; color: #8e8e93; font-family: var(--font-montserrat), sans-serif; font-size: .65rem; letter-spacing: 3px; line-height: 1.4; pointer-events: none; transition: top .28s ease, color .28s ease, transform .28s ease; }
        .form-field:focus-within label, .form-field:has(> input:not([type="hidden"]):not(:placeholder-shown)) label, .form-field:has(.phone-number-input:not(:placeholder-shown)) label, .form-field:has(textarea:not(:placeholder-shown)) label { top: 0; color: #c6c7cb; transform: translateY(-2px); }
        .contact-phone-field { display: grid; grid-template-columns: max-content minmax(0, 1fr); gap: 12px; align-items: end; }
        .contact-country-dropdown { position: relative; }
        .contact-country-trigger { display: inline-flex; align-items: center; gap: 9px; min-width: 96px; height: 48px; padding: 0 10px; border: 0; border-bottom: 1px solid rgba(255,255,255,.2); background: transparent; color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .85rem; cursor: pointer; }
        .contact-country-trigger .contact-icon { width: 18px; height: 18px; }
        .contact-country-code, .phone-number-input { font-family: var(--font-montserrat), sans-serif; font-variant-numeric: tabular-nums; font-feature-settings: "tnum" 1; }
        .phone-number-input { letter-spacing: .1em; }
        .contact-country-arrow { color: #8e8e93; font-size: .65rem; }
        .contact-country-menu { position: absolute; z-index: 20; bottom: calc(100% + 8px); left: 0; width: min(340px, 82vw); max-height: 320px; display: flex; flex-direction: column; background: #111318; border: 1px solid rgba(255,255,255,.18); box-shadow: 0 -15px 30px rgba(0,0,0,.5); }
        .contact-country-search { position: relative; padding: 10px; border-bottom: 1px solid rgba(255,255,255,.08); }
        .contact-search-icon { position: absolute; z-index: 1; top: 50%; left: 20px; width: 16px; height: 16px; transform: translateY(-50%); stroke: #8e8e93; stroke-width: 1.5; stroke-linecap: round; pointer-events: none; }
        .contact-country-search input { width: 100%; padding: 9px 10px 9px 34px; border: 1px solid rgba(255,255,255,.12); background: rgba(0,0,0,.2); color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .85rem; outline: 0; }
        .contact-country-options { overflow-y: auto; display: flex; flex-direction: column; }
        .contact-country-options button { display: grid; grid-template-columns: 24px minmax(0, 1fr) auto; gap: 8px; align-items: center; padding: 10px 14px; border: 0; background: transparent; color: #a7a9af; text-align: left; font-family: var(--font-montserrat), sans-serif; cursor: pointer; }
        .contact-country-options button:hover, .contact-country-options button[aria-selected="true"] { background: rgba(255,255,255,.06); color: #f5f5f3; }
        .contact-country-options button span:nth-child(2) { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .contact-country-options button span:last-child { color: #8e8e93; font-size: .75rem; }
        .contact-country-empty { margin: 0; padding: 14px; color: #8e8e93; font-family: var(--font-montserrat), sans-serif; font-size: .8rem; }
        .form-field input, .form-field textarea { width: 100%; min-width: 0; padding: 12px 0 15px; border: 0; border-bottom: 1px solid rgba(255,255,255,.2); outline: 0; resize: vertical; background: transparent; color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .9rem; transition: border-color .3s ease; }
        .form-field textarea { min-height: 120px; line-height: 1.7; }
        .form-field input:focus, .form-field textarea:focus { border-color: #f5f5f3; }
        .form-field input::placeholder, .form-field textarea::placeholder { color: transparent; transition: color .2s ease; }
        .form-field input:focus::placeholder, .form-field textarea:focus::placeholder { color: #696b72; }
        .submit-button, .success-message button { width: fit-content; display: inline-flex; align-items: center; gap: 1rem; padding: 14px 0; border: 0; background: transparent; color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .7rem; font-weight: 600; letter-spacing: 3px; cursor: pointer; transition: color .3s ease, transform .3s ease; }
        .submit-button:hover, .success-message button:hover { color: #a7a9af; transform: translateX(5px); }
        .submit-button span, .success-message button span, .footer-link span { display: inline-block; transition: transform .3s ease; }
        .submit-button:hover span, .success-message button:hover span, .footer-link:hover span { transform: translateX(4px); }
        .submit-button:disabled { color: #696b72; cursor: wait; }
        .form-error { color: #d6aaaa; font-family: var(--font-montserrat), sans-serif; font-size: .75rem; line-height: 1.6; }
        .success-message { min-height: 370px; animation: soft-rise-in 1.35s cubic-bezier(.2,.7,.2,1) both; }
        .success-mark { display: block; margin-bottom: 34px; color: #696b72; font-family: var(--font-montserrat), sans-serif; font-size: .7rem; letter-spacing: 3px; }
        .success-message h2 { max-width: 450px; margin: 0; color: #f5f5f3; font-size: clamp(2.5rem, 5vw, 4.5rem); font-weight: 400; line-height: 1; }
        .success-message p { margin: 26px 0 30px; color: #a7a9af; font-family: var(--font-montserrat), sans-serif; font-size: .9rem; }
        .contact-footer { display: flex; justify-content: space-between; align-items: center; margin: 0; padding: 46px clamp(1.5rem, 5vw, 5rem) 70px; border-top: 1px solid rgba(255,255,255,.06); color: #696b72; font-family: var(--font-montserrat), sans-serif; font-size: .7rem; letter-spacing: 2px; }
        .contact-footer .footer-link { display: inline-flex; align-items: center; gap: 8px; color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .78rem; font-weight: 600; letter-spacing: 3px; text-decoration: none; padding: 12px 0; border-bottom: 1px solid #8e8e93; }
        .contact-footer .footer-link:hover { color: #fff; }
        .contact-confirm-overlay { position: fixed; inset: 0; z-index: 2000; display: grid; place-items: center; padding: 24px; background: rgba(0,0,0,.78); backdrop-filter: blur(14px); animation: contactReveal .35s ease both; }
        .contact-confirm-dialog { width: min(520px, 100%); padding: 42px; background: #0b0b0c; border: 1px solid #48484a; box-shadow: 0 30px 70px rgba(0,0,0,.6); }
        .confirm-index { color: #8e8e93; font-family: var(--font-montserrat), sans-serif; font-size: .68rem; letter-spacing: 3px; }
        .contact-confirm-dialog h2 { margin: 28px 0 16px; color: #f5f5f3; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 400; line-height: 1; }
        .contact-confirm-dialog p { margin: 0; color: #8e8e93; font-family: var(--font-montserrat), sans-serif; font-size: .85rem; line-height: 1.7; }
        .confirm-actions { display: flex; gap: 28px; margin-top: 36px; }
        .confirm-actions button { padding: 12px 0; border: 0; border-bottom: 1px solid #8e8e93; background: transparent; color: #f5f5f3; font-family: var(--font-montserrat), sans-serif; font-size: .7rem; font-weight: 600; letter-spacing: 2px; cursor: pointer; }
        .confirm-actions button:first-child { color: #8e8e93; border-color: #48484a; }
        html[dir="rtl"] .contact-country-menu { right: 0; left: auto; }
        html[dir="rtl"] .contact-search-icon { right: 20px; left: auto; }
        html[dir="rtl"] .contact-country-search input { padding: 9px 34px 9px 10px; }
        html[dir="rtl"] .contact-country-options button { text-align: right; }
        @keyframes contactReveal { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 760px) {
          .contact-page .site-header { row-gap: 1rem; padding: 1.5rem 1.5rem 0; }
          .contact-page .site-nav { justify-content: space-between; gap: clamp(.45rem, 3vw, 1.2rem); }
          .contact-page .site-nav-link { font-size: clamp(.7rem, 3vw, .95rem); }
          .contact-content { padding: 0 1.25rem 5rem; }
          .contact-intro { min-height: 650px; padding-top: clamp(18rem, 72vw, 22rem); }
          .contact-intro h1 { font-size: clamp(3.2rem, 15vw, 5rem); }
          .contact-intro > p { margin-top: clamp(5rem, 20vw, 7rem); font-size: clamp(1rem, 5vw, 1.4rem); }
          .contact-grid { grid-template-columns: minmax(0, 1fr); gap: 4.5rem; padding-top: 1rem; }
          .contact-details { gap: 2.5rem; }
          .details-list { gap: 2rem; }
          .contact-link { grid-template-columns: 28px minmax(0, 1fr); gap: .85rem; font-size: .82rem; }
          .contact-link .contact-icon { width: 27px; height: 27px; }
          .contact-socials { gap: .75rem; }
          .contact-socials a { width: 42px; height: 42px; }
          .inquiry-form { gap: 1.75rem; }
          .contact-country-menu { width: min(340px, calc(100vw - 40px)); }
          .contact-confirm-dialog { padding: 30px 24px; }
          .contact-footer { flex-direction: column; gap: 24px; align-items: flex-start; padding: 44px 24px 58px; }
        }
      `}</style>
    </div>
  );
}