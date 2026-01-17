import "./Vision.css";
import { motion } from "framer-motion";

import image from "../../assets/images/Localités/Vision/image.webp";

function Vision() {
  return (
    <section className="vision" id="vision">
      <motion.div
        className="image"
        initial={{ x: -40, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <img src={image} alt="image" />
      </motion.div>

      <motion.div
        className="content"
        initial={{ x: 40, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
      >
        <h4>
          Nous ne construisons pas simplement des résidences. Nous imaginons des
          <i> espaces de vie durables</i>, où le <i>design</i>, le{" "}
          <i>confort</i> et la <i>qualité</i> s’unissent pour créer une
          expérience immobilière <i>unique</i>.
        </h4>
        <p>
          Des espaces conçus avec exigence, où le design rencontre le confort
          pour créer une manière d’habiter plus juste et plus durable.
        </p>
      </motion.div>
    </section>
  );
}

export default Vision;
