import "./Team.css";
import { motion } from "framer-motion";

import nassim from "../../assets/images/About/Staff/nassim.webp";
import youcef from "../../assets/images/About/Staff/youcef.webp";
import chouaib from "../../assets/images/About/Staff/chouaib.webp";
import mounir from "../../assets/images/About/Staff/mounir.webp";
import mehdi from "../../assets/images/About/Staff/mehdi.webp";

import SectionTitle from "../SectionTitle/SectionTitle";
import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";

const teamMembers = [
  {
    id: 1,
    name: "Youcef Hamadou",
    image: youcef,
    role: "Directeur Commercial",
    bio: "Avec plus de 15 ans d'expérience dans l'immobilier de luxe, Youcef dirige notre équipe avec passion et expertise.",
    side: "left",
  },
  {
    id: 2,
    name: "M. Chouaib",
    image: chouaib,
    role: "Commercial avec 1 an d'expérience",
    bio: "M. Chouaib est un commercial passionné avec 1 an d'expérience. Il a su comprendre les besoins des clients.",
    side: "right",
  },
  {
    id: 3,
    name: "M. Mounir",
    image: mounir,
    role: "Commercial avec 1 an et demi d'expérience",
    bio: "M. Mounir est un commercial motivé et dévoué avec 1 an et demi d'expérience.",
    side: "left",
  },
  {
    id: 4,
    name: "Mehdi",
    image: mehdi,
    role: "Spécialiste en Digital Marketing",
    bio: "Mehdi avec plus de 5 ans d'expérience dans le domaine Marketing et Infographie.",
    side: "right",
  },
];

function Team() {
  const leftVariant = {
    hidden: { x: -100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  const rightVariant = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 1, ease: "easeOut" },
    },
  };

  return (
    <section className="team" id="team">
      <SectionTitle title={"Rencontrez"} title2={"Nos Experts"} />

      {/* CEO Section */}
      <motion.div
        className="ceo"
        initial={{ width: "25%", opacity: 0 }}
        whileInView={{ width: "100%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      >
        <div className="image">
          <img src={nassim} alt="nassim elkfel" />
        </div>

        <div className="content">
          <h2>Nassim Elkfel</h2>
          <h3>Directeur de l'agence immobilière</h3>
          <p>
            Avec une vision entrepreneuriale et une passion pour l'excellence,
            Nassim dirige ELKFEL Promotion avec détermination et expertise.
          </p>
        </div>
      </motion.div>

      {/* Team Grid */}
      <div className="grid">
        {teamMembers.map((member, index) => (
          <motion.div
            className="card"
            key={member.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={member.side === "left" ? leftVariant : rightVariant}
            transition={{ delay: index * 0.15 }}
          >
            <div className="image">
              <img src={member.image} alt={member.name} />
            </div>
            <div className="content">
              <h2>{member.name}</h2>
              <h3>{member.role}</h3>
              <p>{member.bio}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <BackgroundTitle title={"Vision"} />
    </section>
  );
}

export default Team;
