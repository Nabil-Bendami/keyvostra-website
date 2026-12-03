import { useTranslation } from "../i18n";
import { Link } from "react-router-dom";
import InternationalPresence from "../components/InternationalPresence";
import SEO from "../components/SEO";
import Icon from "../components/Icon";
import ContactForm from "../components/ContactForm";
import FounderShowcase from "../components/FounderShowcase";
import TestimonialCarousel from "../components/TestimonialCarousel";
import CinematicHero from "../components/CinematicHero";
import ExpertiseCards from "../components/ExpertiseCards";
import MotionReveal from "../components/MotionReveal";
import InvestPreview from "../components/InvestPreview";
import RealizationsCarousel from "../components/RealizationsCarousel";
import { testimonials } from "../data/siteData";

export default function Home() {
  const { t } = useTranslation();
  return (
    <MotionReveal>
      <SEO
        title={t("Keyvostra Group — Votre patrimoine, notre engagement")}
        description={t(
          "Keyvostra Group accompagne vos projets immobiliers au Maroc et au Royaume-Uni : investissement, gestion et maintenance.",
        )}
        path="/"
      />
      <CinematicHero />
      <ExpertiseCards />

      <section
        className="kv-section founder-section founder-showcase-section"
        id="approche"
      >
        <FounderShowcase />
        <div className="founder-copy">
          <p className="eyebrow">{t("01 — LE GROUPE")}</p>
          <h2>
            {t("Avant la pierre,")}
            <br />
            {t("il y a")} <em>{t("la confiance.")}</em>
          </h2>
          <p>
            {t(
              "Un projet immobilier est avant tout un projet de vie. Avec Keyvostra Group, Achraf Aitoukrim porte une ambition claire : réunir les expertises dont votre patrimoine a besoin, autour d’une relation humaine et durable.",
            )}
          </p>
          <p>
            {t(
              "Depuis Casablanca, nous accompagnons vos projets au Maroc et collaborons avec un partenaire indépendant au Royaume-Uni pour le développement des relations et des opportunités.",
            )}
          </p>
          <div className="founder-values">
            <span>
              <Icon name="verified_user" /> {t("Transparence")}
            </span>
            <span>
              <Icon name="handshake" /> {t("Proximité")}
            </span>
            <span>
              <Icon name="architecture" /> {t("Exigence")}
            </span>
          </div>
          <Link className="text-link" to="/about">
            {t("Rencontrer Keyvostra")} <Icon name="arrow_outward" />
          </Link>
        </div>
      </section>

      <section className="kv-section home-pillars" aria-labelledby="pillars-title">
        <p className="eyebrow">{t("NOTRE ÉCOSYSTÈME")}</p>
        <h2 id="pillars-title">{t("Quatre piliers complémentaires")}</h2>
        <div className="home-pillars-grid">
          {[
            ["Immobilier, investissement et gestion", "Études de faisabilité, évaluation et conseil stratégique pour appartements, immeubles, terrains, hôtels et locaux industriels ou commerciaux. Coordination de la gestion fondée sur des chiffres réalistes.", "/invest"],
            ["Maintenance et rénovation", "Nous cadrons et coordonnons la rénovation de biens anciens avec des professionnels indépendants : structure, plomberie, électricité, plâtre, menuiserie, carrelage, marbre, peinture, aluminium, vitrage et ventilation.", "/maintenance"],
            ["Académie, conférences et bénévolat", "Mise en pratique pour les jeunes et diplômés, échanges sur les projets et la discipline professionnelle, initiatives locales et orientation gratuite.", "/community"],
            ["Keyvostra Lifestyle", "Un réseau local envisagé autour de l’ameublement, du sport, des cafés et des services quotidiens, pour soutenir les projets émergents et proposer des avantages à la communauté.", "/community"],
          ].map(([title, description, to], i) => <Link className="home-pillar" to={to} key={title}><span>0{i + 1}</span><h3>{t(title)}</h3><p>{t(description)}</p><span aria-hidden="true">↗</span></Link>)}
        </div>
      </section>
      <InternationalPresence />

      <InvestPreview />
      <RealizationsCarousel />

      <section className="trust-section">
        <div className="kv-section">
          <p className="eyebrow">{t("04 — UNE RELATION DURABLE")}</p>
          <h2>
            {t("Votre confiance.")}
            <br />
            <em>{t("Notre premier engagement.")}</em>
          </h2>
          {testimonials.length ? (
            <TestimonialCarousel testimonials={testimonials} />
          ) : (
            <div className="trust-promises">
              <div>
                <span>01</span>
                <h3>{t("Un interlocuteur dédié")}</h3>
                <p>
                  {t(
                    "Un échange direct pour comprendre votre projet et suivre son évolution.",
                  )}
                </p>
              </div>
              <div>
                <span>02</span>
                <h3>{t("Une vision transparente")}</h3>
                <p>
                  {t(
                    "Des étapes claires et des informations utiles pour décider en confiance.",
                  )}
                </p>
              </div>
              <div>
                <span>03</span>
                <h3>{t("Un suivi dans la durée")}</h3>
                <p>
                  {t(
                    "Une attention portée à votre patrimoine, bien au-delà de la transaction.",
                  )}
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="kv-section contact-section" id="contact">
        <div>
          <p className="eyebrow">{t("05 — CONSTRUISONS LA SUITE")}</p>
          <h2>
            {t("Votre prochain projet")}
            <br />
            {t("commence par")}
            <br />
            <em>{t("une conversation.")}</em>
          </h2>
          <p>
            {t(
              "Un investissement en vue ? Un bien à gérer ou à entretenir ? Parlons de vos besoins.",
            )}
          </p>
        </div>
        <div className="home-form">
          <h3>{t("Parlez-nous de votre projet")}</h3>
          <p>{t("Quelques mots pour faire le premier pas.")}</p>
          <ContactForm />
        </div>
      </section>
    </MotionReveal>
  );
}
