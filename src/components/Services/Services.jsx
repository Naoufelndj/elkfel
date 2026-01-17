import "./Services.css";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../SectionTitle/SectionTitle";

const services = [
  {
    id: "01",
    title: "Vente Immobilière",
    text: "Nous vous accompagnons dans la vente de vos biens immobiliers grâce à une expertise approfondie du marché, une stratégie de valorisation efficace et un accompagnement personnalisé pour garantir la meilleure valeur possible.",
  },
  {
    id: "02",
    title: "Achat Immobilier",
    text: "Nous vous aidons à trouver le bien idéal correspondant à vos besoins et à votre budget, tout en vous accompagnant à chaque étape du processus d’achat avec un suivi rigoureux et une assistance juridique complète.",
  },
  {
    id: "03",
    title: "Rénovation Immobilière",
    text: "De la planification à la réalisation, nous prenons en charge tous vos projets de rénovation afin d’optimiser la qualité, le style et la fonctionnalité de votre bien, tout en respectant les délais et les coûts.",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionsRef = useRef([]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 },
    );

    sectionsRef.current.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isMobile]);

  return (
    <section className="services-split">
      <SectionTitle title={"Nos"} title2={"Services"} />
      {isMobile ? (
        // MOBILE: stacked normal sections
        services.map((service) => (
          <motion.div
            key={service.id}
            className="service-mobile"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            <span className="services-eyebrow">Nos Services</span>
            <div className="services-content">
              <h2>{service.title}</h2>
              <p>{service.text}</p>
              <button className="main-button">Nous contacter</button>
              <span className="service-number">{service.id}</span>
            </div>
          </motion.div>
        ))
      ) : (
        // DESKTOP: original split-screen with sticky left + numbers right
        <>
          <div className="services-left">
            <span className="services-eyebrow">Nos Services</span>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                className="services-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                <h2>{services[activeIndex].title}</h2>
                <p>{services[activeIndex].text}</p>
                <button className="main-button">Nous contacter</button>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="services-right">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="services-step"
                data-index={index}
                ref={(el) => (sectionsRef.current[index] = el)}
              >
                <span className={index === activeIndex ? "active" : ""}>
                  {service.id}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
