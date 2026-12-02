import { useTranslation } from "../i18n";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";

export default function CinematicHero() {
  const { t } = useTranslation();
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);
  const pausedByUser = useRef(false);
  useEffect(() => {
    const el = video.current;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = true;
    const sync = () => {
      if (
        visible &&
        !document.hidden &&
        !motion.matches &&
        !pausedByUser.current
      )
        el.play().catch(() => {});
      else el.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  function toggle() {
    const el = video.current;
    pausedByUser.current = !el.paused;
    if (el.paused) el.play().catch(() => {});
    else el.pause();
  }
  return (
    <section className="cinematic-hero" aria-labelledby="hero-title">
      <video
        ref={video}
        className="cinematic-film"
        poster="/images/hero-drone-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        aria-hidden="true"
      >
        <source
          src="/vedio/Drone_shot_of_modern_villas_202609021351.mp4"
          type="video/mp4"
        />
      </video>
      <div className="cinematic-shade" />
      <div className="cinematic-content">
        <p className="cinematic-kicker">
          <span className="status-dot" />{" "}
          {t("L’IMMOBILIER, DANS TOUTES SES DIMENSIONS.")}
        </p>
        <div className="cinematic-wordmark" aria-hidden="true">
          {"KEYVOSTRA".split("").map((letter, i) => (
            <span aria-hidden="true" style={{ "--letter": i }} key={i}>
              {t(letter)}
            </span>
          ))}
          <span className="brand-period" aria-hidden="true">
            .
          </span>
        </div>
        <div className="cinematic-group">{t("G R O U P")}</div>
        <a className="hero-countries" href="#international">
          <span>{t("MA · MAROC")}</span>
          <span aria-hidden="true">↔</span>
          <span>{t("UK · UNITED KINGDOM")}</span>
          <Icon name="arrow_outward" />
        </a>
        <h1 id="hero-title" className="cinematic-headline">{t("Keyvostra Group — Plateforme intégrée de conseil immobilier, coordination de rénovation, accompagnement des jeunes et art de vivre")}</h1>
        <p className="cinematic-description">{t("Nous accompagnons propriétaires, investisseurs et jeunes au Maroc avec une approche pratique, une organisation claire et la méthode Safeguard Square pour les dimensions juridiques, techniques et financières.")}</p>
        <div className="hero-actions">
          <a className="kv-button" href="#contact">
            {t("Parlons de votre projet")} <Icon name="arrow_outward" />
          </a>
          <a className="cinematic-secondary" href="#expertises">
            {t("Découvrir nos expertises")} <Icon name="south" />
          </a>
        </div>
      </div>
      <div className="cinematic-bottom">
        <span>
          <Icon name="location_on" /> {t("MAROC · UNITED KINGDOM")}
        </span>
        <a href="#approche" className="scroll-invitation">
          {t("FAITES DÉFILER")} <Icon name="south" />
        </a>
        <button
          type="button"
          onClick={toggle}
          aria-label={t(
            playing ? "Mettre le fond vidéo en pause" : "Lire le fond vidéo",
          )}
        >
          <Icon name={playing ? "pause" : "play_arrow"} />
        </button>
      </div>
    </section>
  );
}
