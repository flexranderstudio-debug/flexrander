"use client";

import { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import SiteHeader from "../site-header";
import { useLocale } from "../locale-provider";
import { countriesData, filterCountries, getLocalizedCountries } from "../country-data";

const projectsData = [
  { "id": "p1", "title": "Younes Motors, Advanced Automotive Lab", "type": "Experience Design", "desc": "A high-end automotive brand website built around an experimental engineering-lab identity. It features a full-screen cinematic video hero, a technical HUD-style interface (live coordinates, chassis status and emission readouts), and a minimalist dark aesthetic that presents each prototype as a precision-engineered module. Vehicle showcases highlight key performance specs (horsepower, 0-100 km/h, top speed, weight) with bold typography and large imagery. The site is structured across four sections: Home, Showroom, Laboratory, and Manifesto. It is fully responsive and deployed on a fast, modern hosting stack.", "price": "$4,800", "liveUrl": "https://younes-motors.vercel.app/" },
  { "id": "p2", "title": "VARELLE, Paris / Dubai Luxury Fashion House", "type": "Digital Architecture", desc: `A multi-page digital flagship for a Paris and Dubai luxury fashion house. The experience opens with a cinematic full-screen video hero announcing the Fall Winter 2026 Couture Drop, framed by the tagline "Architectural Timeless Confidence." A curated "Iconic Statements" section showcases signature pieces with pricing and a refined view-piece flow. The site spans six pages: Collections, New Drops, a Digital Lookbook, The Atelier, Our Manifesto, and a Concierge-style Contact page. Minimal typography, generous white space, and editorial imagery keep the focus on craftsmanship and the brand's couture identity. Fully responsive and built for a high-end fashion audience across European and Gulf markets.`, "price": "$12,000", "liveUrl": "https://varelle.vercel.app/" },
  { "id": "p3", "title": "AETHER, Swiss Watchmaking Manufacture", "type": "Portfolio System", desc: `A single-page digital showcase for a Geneva-based haute horlogerie manufacture, built around the idea that a watch is "the one machine still worth winding by hand." The page opens with an interactive watch-anatomy hero (Bezel, Crown, Lug, Dial) and a confident editorial statement, followed by a craftsmanship section highlighting the 217-component in-house Calibre A1 and the fourteen watchmakers who finish each piece from raw plate to sealed case. Three collections in steel, bronze, and platinum are presented with material stories and starting prices in CHF, each leading to an enquiry modal instead of a checkout, which suits a low-volume, appointment-driven brand. A heritage timeline from 1962 to 2023, a head watchmaker's quote, and full atelier contact details complete the story. Restrained typography and a precise, minimal layout mirror the discipline of the product. Fully responsive.`, "price": "$9,500", "liveUrl": "https://aether-dusky-five.vercel.app/" },
  { "id": "p4", "title": "Argent, Quiet Luxury Perfume House", "type": "Immersive Web Design", desc: `A single-page digital storefront for a quiet-luxury perfume house, built around restraint and the idea of "perfume, distilled to silence." The page opens with a minimal hero and a philosophy statement that positions the brand against loud, campaign-driven fragrance marketing. Three hand-blended compositions are presented with their notes, prices, and a slide-in shopping bag that supports an add-to-bag and order-request flow. Craft storytelling covers the 60-hour maceration process, limited lots of forty bottles, and hand-blown platinum-luster glass. A subtle email signup announces new compositions. Refined typography, generous spacing, and a muted palette give the site the calm, tactile feel of the product itself. Fully responsive, with accessibility considerations such as skip-to-content navigation.`, "price": "$8,000", "liveUrl": "https://argent-two.vercel.app/" },
  { "id": "p5", "title": "NOMAVÉL, Luxury Menswear & Womenswear Atelier", "type": "E-Commerce System", desc: `A multi-page digital flagship for a luxury fashion atelier built around the promise "Be Unique." The experience opens with a cinematic full-screen video hero and a Men / Women entry split, leading into a curated "From The Atelier" selection of signature pieces in Giza cotton, silk, and linen. Product detail pages support colour variants with image switching, and dedicated sections cover New Collections, Bespoke Tailoring, the brand story, and an editorial Journal. A concierge-style "Talk to the Atelier" section connects clients by hotline or WhatsApp, while white-glove shipping, bespoke refund, and privacy policies are presented in refined slide-in panels that reinforce trust at the premium level. Restrained typography, generous spacing, and rich editorial imagery keep the focus on craftsmanship. Fully responsive.`, "price": "$13,000", "liveUrl": "https://nomavel.vercel.app/" },
  { "id": "p6", "title": "Forme, Sculptural Jewelry Exhibition", "type": "Web Application", desc: `A single-page digital exhibition for a sculptural fine-jewelry brand, designed as a private gallery rather than a conventional online store. The narrative is built on scarcity: three 18k rose gold pieces, each cast once from a single gesture and never repeated. The page moves from a striking hero and a manifesto statement into the exhibits, where each piece is presented with its own story, finish details, and price. A slide-in shopping bag supports a refined add-to-bag and checkout-request flow, followed by a Provenance section on craftsmanship and authenticity and a minimal "be told when a new form is cast" email signup. Warm, tactile typography and a restrained palette let the gold be the subject. Fully responsive, with accessibility considerations such as skip-to-content navigation.`, "price": "$8,500", "liveUrl": "https://forme-web-sandy.vercel.app/" },
  { "id": "p7", "title": "Younes Automobili, Italian Hypercar Atelier", "type": "Corporate Interface", desc: `A bespoke, single-page digital experience for a Modena-based hypercar atelier producing just twelve cars a year. Crafted with an editorial, understated luxury aesthetic, it pairs a commanding hero statement with a measured-performance data section and a three-model collection (a naturally aspirated V12 flagship, a grand tourer, and a numbered track-only edition). Each model leads to a private-viewing request flow designed around exclusivity and appointment-only sales. Cinematic showroom video, a founder's timeline from 2022 to 2026, and refined micro-interactions complete a brand story built for collectors who value craft over volume. Fully responsive, fast-loading, and delivered with a complete UI/UX design direction.`, "price": "$7,500", "liveUrl": "https://younes-auto-mobill-2.vercel.app/" },
  { "id": "p8", "title": "LUMÉR, Luxury Arabic Perfume House", "type": "SaaS Platform", desc: `A multi-page Arabic (RTL) website for a luxury perfume house, built around the idea that "every fragrance tells a story, not just a scent." The site opens with an editorial hero and a brand-story section, followed by a Best Sellers showcase featuring signature fragrances such as Noir Vanilla and White Musk. A "Why LUMÉR" section highlights natural ingredients, luxury packaging, longevity, and worldwide shipping, while a testimonials block and an FAQ on shipping, ingredient safety, and gifting build trust. Dedicated Collections, Products, and Contact pages complete the journey, with a WhatsApp shortcut for direct client contact and a newsletter signup. Warm, elegant typography and a refined layout designed natively for right-to-left reading suit the Gulf and Arab luxury market. Fully responsive.`, "price": "$7,500", "liveUrl": "https://lumer-teal.vercel.app/" },
  { "id": "p9", "title": "Profi, Italian Restaurant Menu", "type": "Smart Digital Menu", desc: "A streamlined digital menu for an Italian-inspired restaurant, presenting pizza, pasta, lasagna, and burgers with clear pricing in an easy-to-browse experience.", "liveUrl": "https://profi-brown.vercel.app/" },
  { "id": "p10", "title": "VALIO, Café & Restaurant", "type": "Digital Dining Experience", desc: "A welcoming digital presence for VALIO, bringing its café and restaurant identity together with direct call and WhatsApp contact for guests.", "liveUrl": "https://valio-plum.vercel.app/" },
  { "id": "p11", "title": "Grand Coffee, Specialty Roasters & Bakery", "type": "Digital Café Experience", desc: "A polished digital touchpoint for Grand Coffee, celebrating its specialty-roasting and bakery identity with convenient ways for guests to connect.", "liveUrl": "https://grandcaffe.vercel.app/" },
  { "id": "p12", "title": "ASAS, Furniture Presentation", "type": "Interactive Furniture Presentation", desc: "An immersive, room-by-room furniture showcase that introduces signature pieces through editorial storytelling, material details, and illustrative pricing—inviting visitors to explore the collection as if stepping into a home.", "liveUrl": "https://asas-xi-opal.vercel.app/" },
  { "id": "p13", "title": "Terra Incognita, Private Expedition Atelier", "type": "Luxury Expedition Experience", desc: "A private expedition atelier for travelers drawn to the world's last frontiers. From high-altitude Himalayan retreats and nocturnal Aurora flights to remote desert sanctuaries, Patagonian lodges, and deep-sea exploration, every journey is shaped around rare access, elemental landscapes, and discreet, director-led service. An immersive editorial experience culminates in a secure concierge dossier request.", "liveUrl": "https://terra-incognita-plum.vercel.app/" },
];

const defaultCountry = countriesData.find((country) => country.countryCode === "US");
const FORMSPREE_ENDPOINT = "https://formspree.io/f/myezlypj";

const projectCategories = {
  presentation: ["p12"],
  "smart-digital-menu": ["p9", "p10", "p11"],
  website: ["p1", "p2", "p3", "p4", "p6", "p7", "p8"],
  "luxury-website": ["p5", "p13"],
};

const categoryTranslationKeys = {
  presentation: "navPresentation",
  "smart-digital-menu": "navSmartMenu",
  website: "navWebsite",
  "luxury-website": "navLuxuryWebsite",
};

const categoryHeroTranslationKeys = {
  presentation: "workHeroPresentation",
  "smart-digital-menu": "workHeroSmartMenu",
  website: "workHeroWebsite",
  "luxury-website": "workHeroLuxuryWebsite",
};

const translatedDescriptions = {
  fr: [
    "Un site automobile haut de gamme à l’esthétique de laboratoire, avec interface technique, fiches de performance et présentation cinématographique des prototypes.",
    "Une vitrine numérique pour une maison de couture entre Paris et Dubaï, avec collections, lookbook et parcours de contact personnalisé.",
    "Une expérience dédiée à l’horlogerie genevoise : anatomie interactive, savoir-faire, collections et héritage de manufacture.",
    "Une boutique de parfums pensée autour de la sobriété, avec compositions artisanales, récits de fabrication et demande de commande.",
    "Un flagship de mode avec collections, pièces sur mesure, éditorial et accompagnement personnalisé pour la clientèle.",
    "Une galerie numérique privée consacrée à la joaillerie sculpturale, aux pièces rares et à leur histoire artisanale.",
    "Une expérience éditoriale pour un atelier d’hypercars, avec modèles exclusifs, performances et demandes de visite privée.",
    "Un site de parfumerie arabe conçu en RTL, avec collections, récits de marque et contact direct via WhatsApp.",
    "Un menu numérique de restaurant italien présentant pizzas, pâtes, lasagnes et burgers avec des prix clairement indiqués.",
    "Une présence numérique accueillante pour VALIO, réunissant son identité de café-restaurant et un contact direct par téléphone ou WhatsApp.",
    "Une vitrine numérique pour Grand Coffee, mettant en valeur son identité de torréfacteur de café de spécialité et de boulangerie.",
    "Une présentation immersive de mobilier, organisée pièce par pièce, avec récits éditoriaux, détails des matériaux et prix indicatifs.",
    "Un atelier d’expéditions privées vers les dernières frontières du monde : retraites himalayennes, sanctuaires désertiques, fjords patagoniens et explorations sous-marines, avec un accompagnement discret par conciergerie.",
  ],
  ar: [
    "موقع فاخر لعلامة سيارات بهوية مختبر هندسي، يضم واجهة تقنية ومواصفات أداء وعرضًا سينمائيًا للنماذج.",
    "واجهة رقمية لدار أزياء بين باريس ودبي، مع مجموعات وكتاب أزياء وتجربة تواصل خاصة.",
    "تجربة لصناعة الساعات في جنيف، تجمع بين أجزاء الساعة التفاعلية والحرفية والمجموعات والإرث.",
    "متجر عطور هادئ يضم تركيبات يدوية وقصة الصناعة وإمكانية طلب المنتجات.",
    "واجهة أزياء متكاملة تضم المجموعات والتفصيل حسب الطلب والمحتوى التحريري وخدمة خاصة للعملاء.",
    "معرض رقمي خاص للمجوهرات النحتية والقطع النادرة وقصص الحرفية وراءها.",
    "تجربة تحريرية لمشغل سيارات خارقة، تعرض الطرازات الحصرية والأداء وطلبات الزيارة الخاصة.",
    "موقع عطور عربية بتصميم من اليمين إلى اليسار، مع المجموعات وقصة العلامة والتواصل عبر واتساب.",
    "قائمة رقمية لمطعم إيطالي تعرض البيتزا والباستا واللازانيا والبرغر مع الأسعار بوضوح.",
    "حضور رقمي أنيق يجمع هوية VALIO كمقهى ومطعم مع وسائل تواصل مباشرة عبر الهاتف وواتساب.",
    "واجهة رقمية لـ Grand Coffee تبرز هويته في تحميص القهوة المختصة والمخبوزات، مع تسهيل التواصل.",
    "عرض أثاث تفاعلي ينتقل بين غرف المنزل، ويقدم القطع عبر قصص تحريرية وتفاصيل الخامات والأسعار التوضيحية.",
    "تجربة رحلات استكشافية خاصة إلى أبعد بقاع العالم؛ من ملاذات الهيمالايا ورحلات الشفق القطبي إلى صحارى نائية وأكواخ باتاغونيا ورحلات إلى الأعماق، مع خدمة كونسيرج سرية مصممة بعناية.",
  ],
};

export default function WorkPage() {
  const { locale, t } = useLocale();
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [expandedDescriptionId, setExpandedDescriptionId] = useState(null);
  
  const [email, setEmail] = useState("");
  const [clientName, setClientName] = useState("");
  const [countryCode, setCountryCode] = useState(defaultCountry?.code || "+1");
  const [selectedCountry, setSelectedCountry] = useState(defaultCountry);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [searchCountry, setSearchCountry] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const dropdownRef = useRef(null);
  const localizedCountries = useMemo(() => getLocalizedCountries(locale), [locale]);
  const filteredCountries = useMemo(
    () => filterCountries(localizedCountries, searchCountry),
    [localizedCountries, searchCountry],
  );

  useEffect(() => {
    const category = new URLSearchParams(window.location.search).get("category") ?? "";
    setSelectedCategory(Object.hasOwn(projectCategories, category) ? category : "");
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const visibleProjects = projectsData
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => (
      !selectedCategory || projectCategories[selectedCategory].includes(project.id)
    ));

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
      alert(t("secureError"));
      return;
    }

    setIsConfirmOpen(true);
  };

  const handleConfirmedSubmit = async () => {
    setIsConfirmOpen(false);
    setIsSubmitting(true);

    const formData = {
      Template: selectedTemplate,
      Name: clientName,
      Email: email,
      WhatsAppNumber: `${countryCode} ${phoneNumber}`
    };

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setClientName("");
        setEmail("");
        setPhoneNumber("");
      } else {
        alert(t("secureError"));
      }
    } catch (error) {
      alert(t("secureError"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SiteHeader active="work" />

      <main>
        <section className="cinematic-hero">
          <div className="hero-inner-content">
            <h1 className="massive-title-brand">
              <span className="line-one">{t("workHeroTitle")}</span>
            </h1>
            <p className="hero-job-statement">
              {t(selectedCategory ? categoryHeroTranslationKeys[selectedCategory] : "workHeroJob")}
            </p>
          </div>
        </section>

        <section id="works-section" className="fullwidth-portfolio-zone">
        <div className="section-title-wrap">
          <h2 className="section-sub-heading">{t("workSectionTitle")}</h2>
          {selectedCategory && (
            <div className="work-filter-status">
              <span>{t(categoryTranslationKeys[selectedCategory])}</span>
            </div>
          )}
        </div>

        <div className="fullwidth-projects-list">
          {visibleProjects.map(({ project, index }) => (
            <article
              className="panoramic-project-card"
              key={project.id}
              onClick={() => {
                if (expandedDescriptionId === project.id) {
                  setExpandedDescriptionId(null);
                }
              }}
            >
              
              <div className="card-interactive-viewport">
                <iframe
                  src={project.liveUrl}
                  title={`${t("projectPreview")} — ${locale === "en" ? project.title : t(`projectTitle${index + 1}`)}`}
                  loading="lazy"
                  scrolling="no"
                  className="panoramic-embedded-iframe"
                  tabIndex={-1}
                />
                <span className="panoramic-number">0{index + 1}</span>
              </div>

              <div className="card-metadata-footer">
                
                <div className="meta-right-side-block">
                  <h3 className="meta-project-title">{locale === "en" ? project.title : t(`projectTitle${index + 1}`)}</h3>
                  <p className="meta-project-type">{locale === "en" ? project.type : t(`projectType${index + 1}`)}</p>
                </div>
                
                <div className="meta-left-side-block">
                  <div className="project-description">
                    <p
                      className={`meta-project-desc${expandedDescriptionId === project.id ? " is-expanded" : ""}`}
                      id={`project-description-${project.id}`}
                    >
                      {locale === "en" ? project.desc : translatedDescriptions[locale][index]}
                    </p>
                    <button
                      className="project-description-toggle"
                      type="button"
                      aria-expanded={expandedDescriptionId === project.id}
                      aria-controls={`project-description-${project.id}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        setExpandedDescriptionId(
                          expandedDescriptionId === project.id ? null : project.id,
                        );
                      }}
                    >
                      {t(expandedDescriptionId === project.id ? "showLess" : "showMore")}
                    </button>
                  </div>
                  
                  <div className="action-buttons-wrapper">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="panoramic-live-btn"
                    >
                      {t("liveSite")} ↗
                    </a>
                    
                    <button 
                      className="panoramic-shop-now-btn"
                      onClick={() => {
                        setSelectedTemplate(locale === "en" ? project.title : t(`projectTitle${index + 1}`));
                        setIsModalOpen(true);
                        setSubmitSuccess(false);
                      }}
                      type="button"
                    >
                      <span>{t("shopNow")}</span>
                      <span className="panoramic-shop-arrow" aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>

              </div>
            </article>
          ))}
          {visibleProjects.length === 0 && (
            <p className="work-empty-state">{t("workEmpty")}</p>
          )}
        </div>

        </section>
      </main>

      {isModalOpen && (
        <div className="form-modal-overlay">
          <div className="form-modal-container">
            <button className="modal-close-corner" aria-label={t("closeDialog")} onClick={() => setIsModalOpen(false)} type="button">✕</button>
            <div className="modal-header-zone">
              <h3>{t("templateInquiry")}</h3>
              <p className="sub-title">{t("selectedProject")} <span className="highlight-text">{selectedTemplate}</span></p>
            </div>

            {submitSuccess ? (
              <div className="success-state-view">
                <div className="success-icon">✓</div>
                <h4>{t("workSuccessTitle")}</h4>
                <p>{t("workSuccessBody")}</p>
                <button className="back-btn" onClick={() => setIsModalOpen(false)} type="button">{t("backToProjects")}</button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="interactive-checkout-form">
                <div className="form-group">
                  <label htmlFor="client-name">{t("clientName")}</label>
                  <input
                    type="text"
                    id="client-name"
                    name="Name"
                    required
                    placeholder={t("namePlaceholder")}
                    pattern="[\p{L}\s]+"
                    title={t("formNameError")}
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value.replace(/[^\p{L}\s]/gu, ""))}
                    className="standard-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="client-email">{t("yourEmail")}</label>
                  <input 
                    type="email" id="client-email" name="Email" required placeholder="name@example.com"
                    value={email} onChange={(e) => setEmail(e.target.value)} className="standard-input" 
                  />
                </div>
                <div className="form-group font-layout-fix">
                  <label htmlFor="whatsapp-number">{t("whatsappNumber")}</label>
                  <div className="phone-input-wrapper">
                    
                    <div className="country-dropdown-container" ref={dropdownRef}>
                      <button
                        type="button"
                        className="dropdown-trigger-btn"
                        aria-label={t("chooseCallingCode")}
                        aria-haspopup="listbox"
                        aria-expanded={isDropdownOpen}
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      >
                        <span>{selectedCountry?.flag || "🌐"}</span>
                        <span className="country-code-display">{countryCode}</span>
                        <span className="arrow-icon">{isDropdownOpen ? "▾" : "▴"}</span>
                      </button>

                      {isDropdownOpen && (
                        <div className="countries-list-overlay dynamic-dropup-menu">
                          <div className="search-filter-box">
                            <svg className="country-search-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                              <circle cx="8.75" cy="8.75" r="5.75" />
                              <path d="m13 13 4 4" />
                            </svg>
                            <input
                              type="search"
                              aria-label={t("searchCountryShort")}
                              placeholder={t("searchCountryShort")}
                              value={searchCountry}
                              onChange={(e) => setSearchCountry(e.target.value)}
                              className="dropdown-search-input"
                              dir="auto"
                            />
                          </div>
                          <div className="list-options-scroll" role="listbox" aria-label={t("searchCountryShort")}>
                            {filteredCountries.map((country) => (
                                <button
                                  key={country.countryCode}
                                  type="button"
                                  className="country-option-row"
                                  role="option"
                                  aria-selected={selectedCountry?.countryCode === country.countryCode}
                                  onClick={() => {
                                    setCountryCode(country.code);
                                    setSelectedCountry(country);
                                    setIsDropdownOpen(false);
                                    setSearchCountry("");
                                  }}
                                >
                                  <span className="flag-span">{country.flag}</span>
                                  <span className="name-span">{country.displayName}</span>
                                  <span className="code-span">{country.code}</span>
                                </button>
                              ))}
                            {filteredCountries.length === 0 && (
                              <p className="country-option-empty" role="status">{t("noCountries")}</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    <input
                      type="tel"
                      id="whatsapp-number"
                      name="WhatsApp"
                      required
                      inputMode="numeric"
                      minLength={7}
                      maxLength={15}
                      pattern="[0-9]{7,15}"
                      placeholder="50 123 4567"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 15))}
                      className="main-phone-input"
                    />
                  </div>
                </div>

                <input type="hidden" name="Selected Template" value={selectedTemplate} />

                <button 
                  type="submit" 
                  className="submit-checkout-btn"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t("processingInquiry") : t("sendBlueprint")}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {isConfirmOpen && (
        <div className="checkout-confirm-overlay" role="dialog" aria-modal="true" aria-labelledby="checkout-confirm-title">
          <div className="checkout-confirm-dialog">
            <span>03 / {t("confirmSend")}</span>
            <h2 id="checkout-confirm-title">{t("sendInquiry")}</h2>
            <p>{t("sendInquiryBody")}</p>
            <div className="checkout-confirm-actions">
              <button type="button" onClick={() => setIsConfirmOpen(false)}>{t("cancel")}</button>
              <button type="button" onClick={handleConfirmedSubmit}>{t("confirmSend")} <span>→</span></button>
            </div>
          </div>
        </div>
      )}

      <footer className="minimal-footer">
        <p>&copy; 2026 FLEXRENDER STUDIO. {t("footerRights")}</p>
        <Link href="/contact" className="footer-link">{t("buildTogether")}</Link>
      </footer>

      <style jsx global>{`
  :root {
          --bg-dark: #050505;
          --ivory-white: #f5f5f3;
          --pure-white: #ffffff;
          --silver-main: #a3a3a3;
          --silver-muted: #8e8e93;
          --gray-medium: #525252;
          --gray-dark: #48484a;
        }

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body {
          margin: 0;
          background: var(--bg-dark);
          color: var(--ivory-white);
          font-family: var(--font-playfair), var(--font-cinzel), serif;
          overflow-x: hidden;
        }
        a { text-decoration: none; }
        button, input, select, textarea { font-family: inherit; }

        .nav-link, .header-status-badge, .hero-eyebrow-meta, .hero-scroll-trigger,
        .eyebrow-label, .meta-project-type, .panoramic-live-btn,
        .panoramic-shop-now-btn, .cta-btn-link, .minimal-footer, .footer-link,
        .form-group label, .submit-checkout-btn {
          font-family: var(--font-montserrat), sans-serif;
        }
        .massive-title-brand .line-two, .section-sub-heading,
        .meta-project-title, .modal-header-zone h3 {
          font-family: var(--font-cinzel), serif;
        }
        
        .luxury-header {
          position: fixed;
          top: 0; left: 0; width: 100%;
          z-index: 1000;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          padding: 45px 80px;
          background: transparent;
        }
        .header-left { display: flex; align-items: center; }
        .studio-logo-wrap { display: flex; align-items: center; transition: all 0.3s; }
        .studio-logo-img { display: block; object-fit: contain; width: 400px !important; max-width: none; height: 60px !important; opacity: .95; transition: filter .9s ease, transform .9s ease, opacity .9s ease; }
        .studio-logo-wrap:hover .studio-logo-img { filter: drop-shadow(0 0 15px rgba(255,255,255,.08)); transform: scale(1.025); opacity: 1; }
        .header-center { display: flex; gap: 60px; }
        .nav-link {
          color: var(--silver-muted);
          letter-spacing: 4px;
          font-size: 0.75rem;
          font-weight: 500;
          text-transform: uppercase;
          transition: color 0.3s ease;
        }
        .nav-link:hover, .nav-link.active { color: var(--pure-white); }
        .header-right { text-align: right; color: var(--gray-medium); font-size: 0.7rem; letter-spacing: 2px; }
        .cinematic-hero {
          min-height: min(860px, 100vh);
          height: 100vh;
          width: 100%;
          box-sizing: border-box;
          background: #111318;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 140px 80px 100px;
          position: relative;
        }
        .hero-inner-content { width: 100%; max-width: none; display: grid; justify-items: center; gap: clamp(3.5rem, 12vh, 6rem); margin: 0 auto; text-align: center; }
        .massive-title-brand { margin: 0; font-size: clamp(3.5rem, 10vw, 6rem); line-height: .95; font-weight: 400; letter-spacing: -.045em; color: var(--pure-white); max-width: 1000px; overflow-wrap: anywhere; animation: soft-rise-in 1.45s cubic-bezier(.2,.7,.2,1) .18s both; }
        .massive-title-brand span { display: block; }
        .hero-job-statement { max-width: 900px; font-size: clamp(1rem, 2.5vw, 1.8rem); color: var(--pure-white); font-style: italic; font-weight: 400; text-transform: uppercase; margin: 0; letter-spacing: .01em; animation: soft-rise-in 1.5s cubic-bezier(.2,.7,.2,1) .35s both; }

        .fullwidth-portfolio-zone { width: 100%; padding: 120px 0; margin: 0 auto; }
        .section-title-wrap { margin-bottom: 60px; padding: 0 80px; }
        .eyebrow-label { color: var(--silver-muted); letter-spacing: 4px; font-size: 0.75rem; text-transform: uppercase; margin: 0 0 12px 0; }
        .section-sub-heading { font-size: clamp(1.8rem, 4vw, 3.5rem); margin: 0; font-weight: 400; color: var(--pure-white); letter-spacing: -1px; animation: soft-rise-in 1.45s cubic-bezier(.2,.7,.2,1) .12s both; }
        .work-filter-status { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin-top: 20px; color: var(--silver-main); font-family: var(--font-montserrat), sans-serif; font-size: .75rem; letter-spacing: .12em; }
        .work-filter-status a { color: var(--ivory-white); text-decoration: underline; text-underline-offset: 4px; }
        
        .fullwidth-projects-list { display: flex; flex-direction: column; gap: 90px; margin-top: 40px; }
        .panoramic-project-card { display: flex; flex-direction: column; width: 100%; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 50px; animation: soft-rise-in 1.5s cubic-bezier(.2,.7,.2,1) both; }
        .panoramic-project-card:nth-child(2) { animation-delay: .14s; }
        .panoramic-project-card:nth-child(3) { animation-delay: .28s; }
        
        .card-interactive-viewport { width: 100%; height: min(68vh, 720px); min-height: 380px; background: #000; border: 1px solid rgba(255,255,255,0.06); position: relative; overflow: hidden; }
        .panoramic-embedded-iframe { display: block; width: 100%; max-width: none; height: 100%; border: none; background: #fff; pointer-events: none; overflow: hidden; -ms-overflow-style: none; scrollbar-width: none; }
        .panoramic-embedded-iframe::-webkit-scrollbar { display: none; }
        .panoramic-number { position: absolute; bottom: 20px; right: 30px; font-size: 5rem; font-weight: 200; color: rgba(255,255,255,0.03); z-index: 5; pointer-events: none; }
        .card-metadata-footer { display: grid; grid-template-columns: 1fr 1.2fr; gap: 60px; align-items: flex-start; padding: 32px 80px 0; }
        
        .meta-right-side-block { display: flex; flex-direction: column; gap: 8px; text-align: left; }
        .meta-project-title { font-size: 1.6rem; font-weight: 500; color: var(--pure-white); margin: 0; letter-spacing: -0.5px; }
        .meta-project-type { color: var(--silver-main); letter-spacing: 2px; text-transform: uppercase; font-size: 0.68rem; margin: 0; }
        .meta-left-side-block { display: flex; flex-direction: column; gap: 24px; }
        .project-description { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; }
        .meta-project-desc { color: var(--silver-muted); line-height: 1.7; font-size: 0.95rem; margin: 0; }
        .project-description-toggle { display: none; padding: 0; border: 0; background: none; color: var(--ivory-white); font-size: 0.8rem; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
        .work-empty-state { margin: 0; padding: 3rem 1.5rem; color: var(--silver-muted); text-align: center; font-size: clamp(1rem, 2vw, 1.4rem); }
        .action-buttons-wrapper { display: flex; gap: 16px; width: 100%; }
        
        .panoramic-live-btn { flex: 1; min-height: 52px; display: inline-flex; align-items: center; justify-content: center; text-align: center; background: rgba(255,255,255,.015); border: 1px solid rgba(255,255,255,.22); color: var(--ivory-white); padding: 14px 12px; font-size: 0.72rem; letter-spacing: 2px; font-weight: 500; text-transform: uppercase; cursor: pointer; transition: color .3s ease, border-color .3s ease, background .3s ease, transform .3s ease; }
        .panoramic-live-btn:hover { color: var(--pure-white); border-color: rgba(255,255,255,.65); background: rgba(255,255,255,.06); transform: translateY(-2px); }
        
        .panoramic-shop-now-btn { flex: 1; min-height: 52px; display: inline-flex; align-items: center; justify-content: space-between; gap: 16px; background: linear-gradient(110deg, #f4f2ec, #dedbd3); color: var(--bg-dark); border: 1px solid rgba(255,255,255,.76); padding: 8px 10px 8px 20px; font-size: 0.72rem; letter-spacing: 2px; font-weight: 600; text-transform: uppercase; cursor: pointer; transition: background .3s ease, box-shadow .3s ease, transform .3s ease; }
        .panoramic-shop-now-btn:hover { background: #fff; box-shadow: 0 8px 22px rgba(255,255,255,.12); transform: translateY(-2px); }
        .panoramic-shop-arrow { width: 34px; height: 34px; display: inline-grid; flex: none; place-items: center; border: 1px solid rgba(5,5,5,.18); border-radius: 50%; font-size: 1rem; line-height: 1; transition: color .3s ease, background .3s ease, transform .3s ease; }
        .panoramic-shop-now-btn:hover .panoramic-shop-arrow { background: var(--bg-dark); color: var(--ivory-white); transform: rotate(45deg); }
        .panoramic-live-btn:focus-visible, .panoramic-shop-now-btn:focus-visible { outline: 2px solid var(--pure-white); outline-offset: 4px; }
        .form-modal-overlay { 
          position: fixed; 
          top: 0; left: 0; width: 100%; height: 100%; 
          background: rgba(0, 0, 0, 0.8); 
          backdrop-filter: blur(15px); 
          z-index: 2500; 
          display: flex; 
          justify-content: center; 
          align-items: center; 
          padding: 24px; 
          animation: fadeIn 0.35s ease; 
        }
        .checkout-confirm-overlay { position: fixed; inset: 0; z-index: 4000; display: grid; place-items: center; padding: 24px; background: rgba(0,0,0,.78); backdrop-filter: blur(14px); animation: fadeIn .3s ease; }
        .checkout-confirm-dialog { width: min(520px, 100%); padding: 42px; background: #0b0b0c; border: 1px solid var(--gray-dark); box-shadow: 0 30px 70px rgba(0,0,0,.6); }
        .checkout-confirm-dialog > span { color: var(--silver-muted); font-family: var(--font-montserrat), sans-serif; font-size: .68rem; letter-spacing: 3px; }
        .checkout-confirm-dialog h2 { margin: 28px 0 16px; color: var(--pure-white); font-family: var(--font-cinzel), serif; font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 400; line-height: 1; }
        .checkout-confirm-dialog p { margin: 0; color: var(--silver-muted); font-family: var(--font-montserrat), sans-serif; font-size: .85rem; line-height: 1.7; }
        .checkout-confirm-actions { display: flex; gap: 28px; margin-top: 36px; }
        .checkout-confirm-actions button { padding: 12px 0; border: 0; border-bottom: 1px solid var(--silver-muted); background: transparent; color: var(--ivory-white); font-family: var(--font-montserrat), sans-serif; font-size: .7rem; font-weight: 600; letter-spacing: 2px; cursor: pointer; }
        .checkout-confirm-actions button:first-child { color: var(--silver-muted); border-color: var(--gray-dark); }
        .form-modal-container { 
          background: #0b0b0c; 
          border: 1px solid var(--gray-dark); 
          width: 100%; 
          max-width: 540px; 
          padding: 40px; 
          position: relative; 
          box-shadow: 0 30px 60px rgba(0,0,0,0.6); 
        }
        .modal-close-corner { 
          position: absolute; 
          top: 24px; right: 24px; 
          background: none; border: none; 
          color: var(--silver-muted); 
          font-size: 1.1rem; 
          cursor: pointer; 
        }
        .modal-header-zone { margin-bottom: 32px; }
        .modal-header-zone h3 { margin: 0 0 8px; font-size: 1.6rem; font-weight: 400; color: var(--pure-white); letter-spacing: -0.5px; }
        .modal-header-zone .sub-title { margin: 0; color: var(--silver-muted); font-size: 0.88rem; }
        .highlight-text { color: var(--ivory-white); font-weight: 500; }

        .interactive-checkout-form { display: grid; gap: 24px; }
        .form-group { display: flex; flex-direction: column; gap: 8px; position: relative; }
        .form-group label { color: var(--silver-main); font-size: 0.72rem; letter-spacing: 1.5px; text-transform: uppercase; }
        .standard-input, .readonly-input { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); padding: 14px 16px; color: var(--pure-white); font-size: 0.95rem; outline: none; }
        .standard-input:focus { border-color: var(--silver-main); background: rgba(255,255,255,0.04); }
        .readonly-input { color: var(--silver-main); background: rgba(255,255,255,0.01); cursor: not-allowed; font-weight: bold; }

        .phone-input-wrapper { display: flex; gap: 10px; position: relative; }
        .country-dropdown-container { position: relative; display: flex; }
        .dropdown-trigger-btn { width: max-content; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); padding: 0 14px; display: flex; align-items: center; gap: 8px; cursor: pointer; color: var(--pure-white); }
        .country-code-display { color: var(--pure-white); font-size: 0.95rem; white-space: nowrap; }
        .arrow-icon { color: var(--silver-muted); font-size: 0.65rem; }

        .dynamic-dropup-menu { 
          position: absolute; 
          bottom: calc(100% + 6px); 
          top: auto !important; 
          left: 0; width: 320px; 
          max-height: 280px; 
          background: #111112; 
          border: 1px solid var(--gray-dark); 
          z-index: 3000; 
          display: flex; 
          flex-direction: column; 
          box-shadow: 0 -15px 30px rgba(0,0,0,0.5); 
        }
        .search-filter-box { position: relative; padding: 10px; border-bottom: 1px solid rgba(255,255,255,0.05); }
        .country-search-icon { position: absolute; z-index: 1; top: 50%; left: 20px; width: 16px; height: 16px; transform: translateY(-50%); stroke: var(--silver-muted); stroke-width: 1.5; stroke-linecap: round; pointer-events: none; }
        .dropdown-search-input { width: 100%; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.08); padding: 8px 12px 8px 34px; color: var(--pure-white); font-size: 0.85rem; outline: none; }
        .dropdown-search-input:focus { border-color: rgba(255,255,255,.35); }
        .list-options-scroll { flex: 1; overflow-y: auto; display: flex; flex-direction: column; }
        .list-options-scroll::-webkit-scrollbar { width: 4px; }
        .list-options-scroll::-webkit-scrollbar-thumb { background: var(--gray-medium); }
        .country-option-row { width: 100%; padding: 10px 16px; background: none; border: none; display: flex; align-items: center; cursor: pointer; color: var(--silver-main); font-size: 0.88rem; }
        .country-option-row:hover { background: rgba(255,255,255,0.04); color: var(--pure-white); }
        .country-option-empty { margin: 0; padding: 16px; color: var(--silver-muted); font-size: .85rem; text-align: center; }
        .flag-span { margin-right: 12px; font-size: 1.1rem; }
        .name-span { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 10px; }
        .code-span { color: var(--silver-muted); font-size: 0.8rem; font-family: monospace; }
        .main-phone-input { flex: 1; background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.08); padding: 14px 16px; color: var(--pure-white); font-size: 0.95rem; outline: none; }

        .submit-checkout-btn { background: var(--ivory-white); color: var(--bg-dark); border: none; padding: 16px 0; font-size: 0.75rem; letter-spacing: 2px; font-weight: 600; text-transform: uppercase; cursor: pointer; margin-top: 10px; transition: background 0.3s; }
        .submit-checkout-btn:hover { background: var(--pure-white); }
        .submit-checkout-btn:disabled { background: var(--gray-medium); color: var(--silver-muted); cursor: not-allowed; }

        .success-state-view { text-align: center; padding: 20px 0; direction: rtl; }
        .success-icon { width: 64px; height: 64px; background: rgba(255,255,255,0.05); border: 1px solid var(--silver-main); color: var(--pure-white); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; margin: 0 auto 24px; }
        .success-state-view h4 { font-size: 1.4rem; color: var(--pure-white); margin: 0 0 12px; font-weight: 400; }
        .success-state-view p { color: var(--silver-main); font-size: 0.9rem; line-height: 1.6; margin: 0 0 32px; }
        .back-btn { background: none; border: 1px solid var(--gray-medium); color: var(--ivory-white); padding: 12px 32px; font-size: 0.72rem; letter-spacing: 1px; cursor: pointer; }
        .back-btn:hover { border-color: var(--ivory-white); background: rgba(255,255,255,0.03); }

        .font-layout-fix { direction: ltr; text-align: left; }

        .cta-panel-panoramic { display: flex; justify-content: space-between; align-items: center; margin: 120px 80px 0; border-top: 1px solid var(--gray-dark); border-bottom: 1px solid var(--gray-dark); padding: 50px 0; }
        .cta-panel-panoramic p { margin: 0; font-size: clamp(1.2rem, 2vw, 2.5rem); color: var(--ivory-white); font-weight: 300; }
        .cta-btn-link { color: var(--ivory-white); border: 1px solid var(--gray-medium); padding: 14px 24px; letter-spacing: 2px; text-transform: uppercase; font-size: 0.72rem; transition: all 0.3s; }
        .cta-btn-link:hover { background: var(--ivory-white); color: var(--bg-dark); }
        
        .minimal-footer { display: flex; justify-content: space-between; align-items: center; padding: 46px 80px 70px; color: var(--gray-medium); letter-spacing: 2px; font-size: 0.7rem; border-top: 1px solid rgba(255,255,255,0.04); }
        .footer-link { display: inline-flex; align-items: center; padding: 12px 0; color: var(--ivory-white); border-bottom: 1px solid var(--silver-muted); letter-spacing: 3px; text-transform: uppercase; font-weight: 600; }

        @keyframes fadeIn { from { opacity: 0; transform: scale(0.98); } to { opacity: 1; transform: scale(1); } }

        @media (max-width: 1024px) {
          .luxury-header { padding: 35px 40px; }
          .header-center { gap: 35px; }
          .card-metadata-footer { grid-template-columns: 1fr; gap: 30px; padding: 32px 40px 0; }
          .card-interactive-viewport { height: 380px; }
          .cinematic-hero { min-height: 760px; padding: 150px 40px 80px; }
          .section-title-wrap { padding: 0 40px; }
        }
        @media (max-width: 768px) {
          .luxury-header { grid-template-columns: 1fr; gap: 16px; padding: 22px 24px; }
          .header-left { justify-content: center; }
          .studio-logo-wrap { justify-content: center; transform: none !important; }
          .header-center { justify-content: space-between; gap: 8px; width: 100%; }
          .nav-link { font-size: 0.57rem; letter-spacing: 1.5px; }
          .studio-logo-img { width: 280px !important; max-width: 100%; height: 42px !important; }
          .cinematic-hero { min-height: 680px; height: 88vh; padding: 130px 24px 70px; align-items: center; }
          .hero-inner-content { gap: 3.5rem; }
          .massive-title-brand { font-size: clamp(2.35rem, 12vw, 5rem); letter-spacing: -.045em; }
          .hero-job-statement { font-size: 1rem; line-height: 1.5; }
          .fullwidth-portfolio-zone { padding: 80px 0; }
          .section-title-wrap { padding: 0 24px; }
          .card-interactive-viewport { height: 300px; min-height: 260px; }
          .card-metadata-footer { padding: 24px; }
          .meta-project-desc:not(.is-expanded) { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
          .project-description-toggle { display: inline-flex; font-family: var(--font-montserrat), sans-serif; }
          .cta-panel-panoramic { flex-direction: column; align-items: flex-start; gap: 24px; margin: 80px 24px 0; }
          .minimal-footer { flex-direction: column; align-items: flex-start; gap: 24px; padding: 44px 24px 58px; text-align: left; }
          .dynamic-dropup-menu { width: min(320px, 80vw); }
          .checkout-confirm-dialog { padding: 30px 24px; }
        }
      `}</style>
    </>
  );
}
