"use client";

import SiteHeader from "../site-header";
import { useLocale } from "../locale-provider";

export default function AboutPage() {
  const { t } = useLocale();
  const principles = [
    ["studioClarityTitle", "studioClarityText"],
    ["studioRestraintTitle", "studioRestraintText"],
    ["studioCraftTitle", "studioCraftText"],
  ];

  return (
    <div className="studio-page">
      <SiteHeader active="about" />

      <main className="studio-content">
        <section className="studio-hero" aria-labelledby="studio-title">
          <h1 id="studio-title">{t("studioTitle")}</h1>
          <p>{t("studioTagline")}</p>
        </section>

        <section className="studio-principles" aria-label={t("studioPrinciples")}>
          {principles.map(([title, description]) => (
            <article className="studio-principle" key={title}>
              <h2>{t(title)}</h2>
              <p>{t(description)}</p>
            </article>
          ))}
        </section>
      </main>

      <style jsx global>{`
        .studio-page {
          min-height: 100vh;
          overflow: hidden;
          background: #111318;
          color: #f5f5f3;
          font-family: var(--font-playfair), "Times New Roman", serif;
          -webkit-font-smoothing: antialiased;
        }

        .studio-page .site-header {
          grid-template-columns: 1fr auto;
          grid-template-rows: auto auto;
          row-gap: 1.5rem;
          padding: 2.4rem clamp(1.5rem, 5.8vw, 3.5rem);
        }

        .studio-page .site-logo {
          grid-column: 1;
          grid-row: 1;
        }

        .studio-page .language-picker {
          grid-column: 2;
          grid-row: 1;
        }

        .studio-page .site-nav {
          grid-column: 1 / -1;
          grid-row: 2;
          justify-content: center;
          gap: clamp(1.5rem, 5.5vw, 3rem);
          padding-top: 0;
        }

        .studio-page .site-nav-link {
          font-size: clamp(.9rem, 3vw, 1.25rem);
          font-weight: 400;
          letter-spacing: 0;
        }

        .studio-content {
          width: 100%;
          padding: 0 clamp(1.25rem, 4vw, 2rem) 8rem;
          text-align: center;
        }

        .studio-hero {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding-top: clamp(19rem, 44vw, 23rem);
        }

        .studio-hero h1 {
          margin: 0;
          color: #f5f5f3;
          font-size: clamp(3.75rem, 9.5vw, 5rem);
          font-weight: 400;
          letter-spacing: -.055em;
          line-height: 1;
        }

        .studio-hero > p {
          max-width: 100%;
          margin: 3rem 0 0;
          color: #f5f5f3;
          font-size: clamp(1rem, 3.2vw, 1.65rem);
          font-style: italic;
          font-weight: 400;
          line-height: 1.45;
          text-transform: uppercase;
        }

        .studio-principles {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: clamp(13rem, 30vw, 16rem);
          margin: clamp(9rem, 21vw, 10.4rem) auto 0;
        }

        .studio-principle {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2.5rem;
          width: 100%;
        }

        .studio-principle h2,
        .studio-principle p {
          margin: 0;
          color: #f5f5f3;
          font-size: clamp(1.35rem, 3.3vw, 1.7rem);
          font-weight: 400;
          line-height: 1.4;
          text-transform: uppercase;
        }

        @media (max-width: 760px) {
          .studio-page .site-header {
            row-gap: 1rem;
            padding: 1.5rem 1.5rem 0;
          }

          .studio-page .site-nav {
            justify-content: space-between;
            gap: clamp(.45rem, 3vw, 1.2rem);
          }

          .studio-page .site-nav-link {
            font-size: clamp(.7rem, 3vw, .95rem);
          }

          .studio-hero {
            padding-top: clamp(18rem, 72vw, 22rem);
          }

          .studio-hero > p {
            margin-top: 2.5rem;
          }

          .studio-principles {
            gap: 12rem;
            margin-top: 10rem;
          }

          .studio-principle {
            gap: 2rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .studio-page main > :first-child {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
