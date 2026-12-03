import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "../i18n";
import Icon from "./Icon";
import "../styles/expertise-cards.css";

const services = [
  {
    name: "Keyvostra Invest",
    icon: "trending_up",
    to: "/invest",
    description: {
      en: "Cross-border investment advisory, feasibility studies, and structured business planning bridging European and African opportunities.",
      fr: "Conseil en investissement transfrontalier, études de faisabilité et élaboration de plans d’affaires pour relier les opportunités européennes et africaines.",
      ar: "استشارات الاستثمار عبر الحدود، ودراسات الجدوى، وإعداد خطط أعمال منظمة تربط بين الفرص في أوروبا وأفريقيا.",
    },
  },
  {
    name: "Keyvostra Immo",
    icon: "real_estate_agent",
    to: "/rent-sale",
    description: {
      en: "End-to-end real estate advisory, property acquisition, sales, and rental positioning across residential, commercial, and land assets.",
      fr: "Conseil immobilier de bout en bout, acquisition, vente et positionnement locatif pour les biens résidentiels, commerciaux et les terrains.",
      ar: "استشارات عقارية متكاملة تشمل الاقتناء والبيع والتموضع في سوق الإيجار للعقارات السكنية والتجارية والأراضي.",
    },
  },
  {
    name: "Keyvostra Management",
    icon: "apartment",
    to: "/management",
    description: {
      en: "Structured property and asset management focused on operational clarity, vendor coordination, and performance oversight.",
      fr: "Gestion structurée des biens et des actifs, centrée sur la clarté des opérations, la coordination des prestataires et le suivi des performances.",
      ar: "إدارة منظمة للعقارات والأصول تركز على وضوح العمليات وتنسيق عمل مقدمي الخدمات ومتابعة الأداء.",
    },
  },
  {
    name: "Keyvostra Maintenance",
    icon: "construction",
    to: "/maintenance",
    description: {
      en: "Management and coordination of property maintenance and renovation workflows through independent professionals and service partners.",
      fr: "Gestion et coordination des travaux de maintenance et de rénovation immobilière avec des professionnels indépendants et des prestataires partenaires.",
      ar: "إدارة وتنسيق أعمال صيانة العقارات وتجديدها بالتعاون مع مهنيين مستقلين وشركاء في تقديم الخدمات.",
    },
  },
  {
    name: "Keyvostra Lifestyle",
    icon: "local_cafe",
    to: "/community#lifestyle",
    description: {
      en: "Curated everyday benefits, partner privileges, and modern urban living solutions designed around practical value.",
      fr: "Une sélection d’avantages au quotidien, de privilèges auprès de partenaires et de solutions pratiques pour la vie urbaine moderne.",
      ar: "مزايا يومية مختارة، وامتيازات لدى الشركاء، وحلول عملية تناسب الحياة الحضرية الحديثة.",
    },
  },
  {
    name: "Keyvostra Youth & Resilience",
    icon: "groups",
    to: "/community#youth",
    description: {
      en: "Youth mentorship, community initiatives, and practical resilience-building programs supporting long-term personal and entrepreneurial growth.",
      fr: "Mentorat pour les jeunes, initiatives communautaires et programmes pratiques de renforcement de la résilience pour soutenir le développement personnel et entrepreneurial à long terme.",
      ar: "توجيه الشباب، ومبادرات مجتمعية، وبرامج عملية لتعزيز القدرة على مواجهة التحديات ودعم التطور الشخصي وريادة الأعمال على المدى الطويل.",
    },
  },
];

const mobileCardsQuery = "(max-width: 700px), (hover: none), (pointer: coarse)";

export default function ExpertiseCards() {
  const { language, t } = useTranslation();
  const grid = useRef(null);
  const [activeCard, setActiveCard] = useState(null);

  useEffect(() => {
    const list = grid.current;
    const mobile = window.matchMedia(mobileCardsQuery);
    const viewport = window.visualViewport;
    let frame = 0;

    function update() {
      frame = 0;
      if (!mobile.matches) {
        setActiveCard(null);
        return;
      }
      const center = viewport
        ? viewport.offsetTop + viewport.height / 2
        : window.innerHeight / 2;
      const { top, bottom } = list.getBoundingClientRect();
      if (center < top || center > bottom) {
        setActiveCard(null);
        return;
      }

      let closest = null;
      let closestDistance = Infinity;
      Array.from(list.children).forEach((card, index) => {
        const { top, height } = card.getBoundingClientRect();
        const distance = Math.abs(top + height / 2 - center);
        if (distance < closestDistance) {
          closest = index;
          closestDistance = distance;
        }
      });
      setActiveCard(closest);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function onMobileLayoutChange() {
      if (mobile.matches) scheduleUpdate();
    }

    const observer = new ResizeObserver(onMobileLayoutChange);
    observer.observe(list);
    observer.observe(document.body);
    window.addEventListener("scroll", onMobileLayoutChange, { passive: true });
    window.addEventListener("resize", onMobileLayoutChange);
    viewport?.addEventListener("scroll", onMobileLayoutChange, { passive: true });
    viewport?.addEventListener("resize", onMobileLayoutChange);
    mobile.addEventListener("change", scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onMobileLayoutChange);
      window.removeEventListener("resize", onMobileLayoutChange);
      viewport?.removeEventListener("scroll", onMobileLayoutChange);
      viewport?.removeEventListener("resize", onMobileLayoutChange);
      mobile.removeEventListener("change", scheduleUpdate);
    };
  }, []);

  return (
    <section className="expertise-section" id="expertises" aria-labelledby="expertise-title">
      <div className="expertise-wrap">
        <h2 className="expertise-heading" id="expertise-title">
          {t("UN ACCOMPAGNEMENT COMPLET")}
        </h2>
        <ul className="expertise-grid" ref={grid}>
          {services.map(({ name, icon, description, to }, index) => {
            const number = String(index + 1).padStart(2, "0");
            const titleId = `expertise-${number}-title`;
            const descriptionId = `expertise-${number}-description`;

            return (
              <li key={name}>
                <Link
                  className="expertise-card"
                  to={to}
                  aria-labelledby={titleId}
                  aria-describedby={descriptionId}
                  data-active={activeCard === index}
                >
                  <div className="expertise-card-inner">
                    <div className="expertise-face expertise-front">
                      <div className="expertise-card-top" aria-hidden="true">
                        <span className="expertise-number">{number}</span>
                        <Icon name="arrow_outward" />
                      </div>
                      <div className="expertise-card-title">
                        <Icon name={icon} />
                        <h3 id={titleId}>{name}</h3>
                      </div>
                    </div>
                    <div className="expertise-face expertise-back">
                      <p className="expertise-back-title" aria-hidden="true">{name}</p>
                      <p className="expertise-description" id={descriptionId}>{description[language]}</p>
                      <span className="expertise-card-cta" aria-hidden="true">
                        {t("En savoir plus")} <Icon name="arrow_outward" />
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
