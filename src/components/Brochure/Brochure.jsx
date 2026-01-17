import "./Brochure.css";
import { motion } from "framer-motion";

import brochureImg from "../../assets/images/Projets/Brochure/Brochure.webp";
import downloadIcon from "../../assets/icons/Actions/download-light.webp";

import brochure from "../../assets/files/Elkfel-Brochure.pdf";

const contentVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { x: -40, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function Brochure() {
  return (
    <section className="brochure">
      {/* Content from left, staggered */}
      <motion.div
        className="content"
        variants={contentVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
      >
        <motion.h2 variants={itemVariants}>
          Téléchargez la brochure complète de toutes les Résidences
        </motion.h2>

        <motion.a
          href={brochure}
          download
          className="secondary-button"
          variants={itemVariants}
        >
          <img src={downloadIcon} alt="download" />
          Télécharger
        </motion.a>
      </motion.div>

      {/* Image from bottom */}
      <motion.div
        className="image"
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      >
        <img src={brochureImg} alt="brochure" />
      </motion.div>
    </section>
  );
}

export default Brochure;
