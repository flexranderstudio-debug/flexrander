"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SiteHeader from "./site-header";
import { useLocale } from "./locale-provider";

const heroVideo = "/Abstract_architectural_motion_video_2d1cb41a.mp4";

const projects = [
  {
    titleKey: "homeProjectOne",
    typeKey: "homeProjectOneType",
    summaryKey: "homeProjectOneSummary",
    image: "/PROFI_cover_1600x1000.png",
    alt: "Smart Digital Menu for Restaurants and Cafes",
    url: "https://profi-brown.vercel.app/",
  },
  {
    titleKey: "homeProjectTwo",
    typeKey: "homeProjectTwoType",
    summaryKey: "homeProjectTwoSummary",
    image: "/WhatsApp Image 2026-11-21 at 1.02.22 AM.jpeg",
    alt: "Minimal architecture and a considered digital space",
    url: "https://varelle.vercel.app/",
  },
  {
    titleKey: "homeProjectThree",
    typeKey: "homeProjectThreeType",
    summaryKey: "homeProjectThreeSummary",
    image: "/WhatsApp Image 2026-11-21 at 12.54.08 AM.jpeg",
    alt: "Luxury fashion identity presented in a digital showroom",
    url: "https://nomavel.vercel.app/",
  },
];

export default function HomePage() {
  const { t } = useLocale();
  const heroSectionRef = useRef(null);
  const heroAudioRef = useRef(null);
  const isHeroAudioEnabledRef = useRef(false);
  const heroVisibilityRef = useRef(1);
  const [isHeroMuted, setIsHeroMuted] = useState(true);
  const [heroAudioError, setHeroAudioError] = useState(false);

  useEffect(() => {
    let animationFrame = 0;

    function updateHeroAudioVolume() {
      animationFrame = 0;

      const section = heroSectionRef.current;
      const audio = heroAudioRef.current;
      if (!section || !audio) return;

      const bounds = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const visibleHeight = Math.max(
        0,
        Math.min(bounds.bottom, viewportHeight) - Math.max(bounds.top, 0)
      );
      const fadeDistance = Math.min(bounds.height, viewportHeight);
      const visibility = fadeDistance > 0
        ? Math.min(1, visibleHeight / fadeDistance)
        : 0;

      heroVisibilityRef.current = visibility;
      audio.volume = isHeroAudioEnabledRef.current ? visibility : 0;
    }

    function scheduleHeroAudioUpdate() {
      if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(updateHeroAudioVolume);
      }
    }

    window.addEventListener("scroll", scheduleHeroAudioUpdate, { passive: true });
    window.addEventListener("resize", scheduleHeroAudioUpdate);
    scheduleHeroAudioUpdate();

    return () => {
      window.removeEventListener("scroll", scheduleHeroAudioUpdate);
      window.removeEventListener("resize", scheduleHeroAudioUpdate);
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  function toggleHeroAudio() {
    const audio = heroAudioRef.current;
    if (!audio) return;

    if (isHeroAudioEnabledRef.current) {
      isHeroAudioEnabledRef.current = false;
      audio.volume = 0;
      audio.pause();
      setIsHeroMuted(true);
      setHeroAudioError(false);
      return;
    }

    isHeroAudioEnabledRef.current = true;
    audio.volume = heroVisibilityRef.current;
    setHeroAudioError(false);

    audio.play()
      .then(() => {
        if (!isHeroAudioEnabledRef.current) return;
        setIsHeroMuted(false);
      })
      .catch(() => {
        if (!isHeroAudioEnabledRef.current) return;
        isHeroAudioEnabledRef.current = false;
        audio.volume = 0;
        setIsHeroMuted(true);
        setHeroAudioError(true);
      });
  }

  return (
    <div className="home-page" id="top">
      <SiteHeader active="home" />

      <main>
        <section
          ref={heroSectionRef}
          className="home-hero"
          aria-labelledby="home-headline"
        >
          <audio
            ref={heroAudioRef}
            src="/5f5e13e8-588a-496f-adc6-ca6f39b2a1c0.mp3"
            loop
            preload="none"
            aria-hidden="true"
          />
          <video
            className="hero-video"
            src={heroVideo}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
          <h1 id="home-headline">{t("homeHeadline")}</h1>
          <button
            type="button"
            className="hero-audio-toggle"
            onClick={toggleHeroAudio}
            aria-label={t(isHeroMuted ? "heroUnmuteAudio" : "heroMuteAudio")}
            aria-pressed={!isHeroMuted}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M11 5 6 9H3v6h3l5 4V5Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {isHeroMuted ? (
                <path
                  d="m16 9 5 6m0-6-5 6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <>
                  <path
                    d="M15 9a5 5 0 0 1 0 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M18 6a9 9 0 0 1 0 12"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </>
              )}
            </svg>
          </button>
          {heroAudioError && (
            <span className="hero-audio-error" role="status">
              {t("heroAudioPlaybackError")}
            </span>
          )}
        </section>

        <section className="home-projects" aria-label={t("homeProjectsLabel")}>
          <div className="home-section-heading">
            <p>{t("homeProjectsLabel")}</p>
          </div>

          {projects.map((project, index) => (
            <article className="home-project" key={project.titleKey}>
              <a
                className="home-project-image"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("homeViewProject")}: ${t(project.titleKey)}`}
              >
                <Image
                  src={project.image}
                  alt={`${t(project.titleKey)} — ${t(project.summaryKey)}`}
                  fill
                  priority={index === 0}
                  sizes="100vw"
                />
              </a>
              <div className="home-project-caption">
                <div className="home-project-main">
                  <h2>{t(project.titleKey)}</h2>
                  <p>{t(project.typeKey)}</p>
                  <span>{t(project.summaryKey)}</span>
                </div>
                <a
                  className="home-project-link"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("homeViewProject")} <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}

        </section>
      </main>

      <footer className="home-footer">
        <p>© {new Date().getFullYear()} FLEXRENDER STUDIO. {t("footerRights")}</p>
        <a href="#top">{t("backToTop")} ↑</a>
      </footer>

      <style jsx global>{`
        .home-page {
          min-height: 100vh;
          overflow: hidden;
          background: #111318;
          color: #f5f5f3;
          font-family: var(--font-playfair), "Times New Roman", serif;
          -webkit-font-smoothing: antialiased;
        }

        .home-hero {
          position: relative;
          isolation: isolate;
          min-height: min(100svh, 900px);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: clamp(1.25rem, 3vw, 2.5rem);
          padding: clamp(8rem, 18vh, 12rem) clamp(1rem, 5vw, 5rem) 4rem;
          text-align: center;
        }

        .home-hero::before {
          position: absolute;
          z-index: 1;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgb(17 19 24 / 42%) 0%,
            rgb(17 19 24 / 34%) 48%,
            rgb(17 19 24 / 72%) 100%
          );
          content: "";
          pointer-events: none;
        }

        .hero-video {
          position: absolute;
          z-index: 0;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-audio-toggle {
          position: absolute;
          z-index: 3;
          right: clamp(1.25rem, 3vw, 2.5rem);
          bottom: clamp(1.25rem, 3vw, 2rem);
          display: grid;
          width: 2.8rem;
          height: 2.8rem;
          place-items: center;
          padding: 0;
          border: 1px solid rgb(245 245 243 / 32%);
          border-radius: 50%;
          background: rgb(17 19 24 / 38%);
          color: #f5f5f3;
          cursor: pointer;
          backdrop-filter: blur(12px);
          transition: background .2s ease, border-color .2s ease, transform .2s ease;
        }

        .hero-audio-toggle:hover {
          transform: scale(1.06);
          border-color: rgb(245 245 243 / 65%);
          background: rgb(17 19 24 / 62%);
        }

        .hero-audio-toggle:focus-visible {
          outline: 2px solid #f5f5f3;
          outline-offset: 3px;
        }

        .hero-audio-toggle svg {
          width: 1.2rem;
          height: 1.2rem;
        }

        .hero-audio-error {
          position: absolute;
          z-index: 3;
          right: clamp(4.5rem, 7vw, 6rem);
          bottom: clamp(1.75rem, 3.8vw, 2.5rem);
          color: #f5f5f3;
          font-family: var(--font-montserrat), Arial, sans-serif;
          font-size: .7rem;
        }

        .home-hero h1 {
          position: relative;
          z-index: 2;
          max-width: 100%;
          margin: 0;
          color: #f5f5f3;
          font-size: clamp(1.65rem, 5vw, 4.5rem);
          font-style: italic;
          font-weight: 400;
          letter-spacing: -.035em;
          line-height: 1.12;
          text-wrap: balance;
          animation: soft-rise-in 1.35s cubic-bezier(.2,.7,.2,1) .18s both;
        }

        .hero-index,
        .home-section-heading,
        .home-project-caption p,
        .home-project-caption span,
        .home-project-link,
        .home-footer {
          font-family: var(--font-montserrat), Arial, sans-serif;
        }

        .hero-index {
          position: relative;
          z-index: 2;
          color: #85878d;
          font-size: clamp(.55rem, .7vw, .7rem);
          letter-spacing: .16em;
          animation: soft-rise-in 1.4s cubic-bezier(.2,.7,.2,1) .42s both;
        }

        .home-projects {
          padding: 0 0 clamp(5rem, 13vw, 12rem);
        }

        .home-section-heading {
          display: flex;
          justify-content: space-between;
          padding: 0 clamp(1rem, 3vw, 2.5rem) 1rem;
          color: #8d8f95;
          font-size: clamp(.58rem, .75vw, .72rem);
          letter-spacing: .12em;
          text-transform: uppercase;
          animation: soft-rise-in 1.4s cubic-bezier(.2,.7,.2,1) both;
        }

        .home-section-heading p {
          margin: 0;
        }

        .home-project {
          margin-bottom: clamp(7rem, 20vw, 17rem);
          animation: soft-rise-in 1.5s cubic-bezier(.2,.7,.2,1) both;
        }

        .home-project:nth-of-type(2) {
          animation-delay: .16s;
        }

        .home-project:nth-of-type(3) {
          animation-delay: .3s;
        }

        .home-project:nth-of-type(4) {
          animation-delay: .44s;
        }

        .home-project:last-of-type {
          margin-bottom: clamp(5rem, 12vw, 10rem);
        }

        .home-project-image {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 1.82;
          overflow: hidden;
          background: #1b1d22;
        }

        .home-project-image :global(img) {
          object-fit: cover;
          object-position: center;
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .home-project-image:hover :global(img) {
          transform: scale(1.025);
        }

        .home-project-caption {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          padding: clamp(.8rem, 1.4vw, 1.25rem) clamp(.75rem, 1.1vw, 1rem) 0;
        }

        .home-project-main {
          min-width: 0;
        }

        .home-project-main h2 {
          margin: 0 0 .45rem;
          font-size: clamp(1.6rem, 2.45vw, 2.15rem);
          font-weight: 400;
          line-height: 1.1;
        }

        .home-project-main p,
        .home-project-main span {
          display: block;
          margin: 0;
          color: #e6e7e9;
          font-size: clamp(.68rem, .8vw, .82rem);
          line-height: 1.65;
        }

        .home-project-main p {
          text-transform: uppercase;
        }

        .home-project-main span {
          margin-top: .45rem;
          color: #a0a2a8;
          font-size: clamp(.78rem, .95vw, .98rem);
          letter-spacing: .01em;
        }

        .home-project-link,
        .home-footer a {
          color: #f5f5f3;
          text-decoration: none;
        }

        .home-project-link {
          display: flex;
          flex: 0 0 auto;
          align-items: center;
          gap: .45rem;
          margin-top: .25rem;
          font-size: clamp(.68rem, .78vw, .8rem);
          white-space: nowrap;
          text-transform: uppercase;
        }

        .home-project-link span {
          transition: transform .2s ease;
        }

        .home-project-link:hover span {
          transform: translate(2px, -2px);
        }

        .home-footer {
          display: flex;
          justify-content: space-between;
          gap: 1.5rem;
          padding: 2rem clamp(1rem, 3vw, 2.5rem) 2.5rem;
          border-top: 1px solid rgb(255 255 255 / 8%);
          color: #85878d;
          font-size: clamp(.55rem, .68vw, .7rem);
          letter-spacing: .08em;
          text-transform: uppercase;
        }

        .home-footer p {
          margin: 0;
        }

        .home-footer a {
          white-space: nowrap;
        }

        @media (max-width: 560px) {
          .home-hero {
            min-height: 64svh;
            padding-top: 8.5rem;
          }

          .hero-audio-toggle {
            right: 1rem;
            bottom: 1rem;
            width: 2.5rem;
            height: 2.5rem;
          }

          .hero-audio-error {
            right: 4rem;
            bottom: 1.8rem;
            max-width: calc(100% - 6rem);
            text-align: end;
          }

          .home-hero h1 {
            font-size: clamp(1.35rem, 6vw, 2rem);
            letter-spacing: -.025em;
          }

          .home-project-image {
            aspect-ratio: 1.82;
          }

          .home-project-caption {
            gap: .5rem;
          }

          .home-project-main h2 {
            font-size: clamp(1.35rem, 6vw, 1.75rem);
          }

          .home-project-main span {
            max-width: 19rem;
          }

          .home-footer {
            align-items: flex-start;
            font-size: .5rem;
            letter-spacing: .04em;
          }
        }

        @media (max-width: 350px) {
          .home-project-caption {
            flex-wrap: wrap;
          }
        }
      `}</style>
    </div>
  );
}
