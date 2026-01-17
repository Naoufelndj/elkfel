import "./Actions.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";

import exploreBg from "../../assets/images/Actions/1.webp";
import projectBg from "../../assets/images/Actions/2.webp";
import downloadBg from "../../assets/images/Actions/3.webp";
import contactBg from "../../assets/images/Actions/4.webp";

import exploreIcon from "../../assets/icons/Actions/explore.webp";
import projectIcon from "../../assets/icons/Actions/project.webp";
import downloadIcon from "../../assets/icons/Actions/download.webp";
import contactIcon from "../../assets/icons/Actions/contact.webp";

import brochure from "../../assets/files/Elkfel-Brochure.pdf";

const cards = [
  {
    title: "Explorer les localités",
    bg: exploreBg,
    icon: exploreIcon,
    link: "/properties",
    type: "internal",
  },
  {
    title: "Découvrir les projets",
    bg: projectBg,
    icon: projectIcon,
    link: "/projets",
    type: "internal",
  },
  {
    title: "Télécharger le catalogue",
    bg: downloadBg,
    icon: downloadIcon,
    link: brochure,
    type: "download",
  },
  {
    title: "Nous contacter",
    bg: contactBg,
    icon: contactIcon,
    link: "/contact",
    type: "internal",
  },
];

function Actions() {
  const titleVariant = {
    hidden: { opacity: 0, x: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section className="actions" id="actions">
      <motion.h3
        className="title"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={titleVariant}
      >
        Nous vous <i>accompagnons</i> à chaque étape. <span>Explorez </span> nos
        localités, <span>découvrez </span> nos projets ou <span>contactez</span>
        -nous pour concrétiser votre <i>futur</i>.
      </motion.h3>

      <div className="actions-container cinematic">
        {cards.map((card, i) => {
          const CardContent = (
            <>
              <div
                className="card-bg"
                style={{ backgroundImage: `url(${card.bg})` }}
              />
              <div className="card-text">
                <h4>{card.title}</h4>
              </div>
              <div className="card-icon">
                <img src={card.icon} alt={card.title} />
              </div>
            </>
          );

          return (
            <motion.div
              className="action-card"
              key={i}
              initial={{ height: 20 }}
              whileInView={{ height: 300 }}
              transition={{ duration: 1.4, ease: "easeOut", delay: i * 0.1 }}
              viewport={{ once: true, amount: 0.5 }}
            >
              {card.type === "internal" ? (
                <Link to={card.link} className="card-link">
                  {CardContent}
                </Link>
              ) : (
                <a href={card.link} download className="card-link">
                  {CardContent}
                </a>
              )}
            </motion.div>
          );
        })}
      </div>

      <BackgroundTitle title={"actions rapides"} />
    </section>
  );
}

export default Actions;
