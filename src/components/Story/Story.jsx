import "./Story.css";

import { motion } from "framer-motion";

// import logo from "../../assets/logo/logo.webp";

import leftImage from "../../assets/images/About/Story/left.webp";
import rightImage from "../../assets/images/About/Story/right.webp";

import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";

function Story() {
  return (
    <section className="story">
      <div className="container">
        <div className="left">
          <motion.h3
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            L’Art de Construire Vos Rêves
          </motion.h3>

          <motion.p
            initial={{ x: -40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Depuis plus de 5 ans, ELKFEL Promotion Immobilière développe des
            résidences haut de gamme, pensées pour le confort et la durabilité.
          </motion.p>

          <motion.div
            className="image"
            initial={{ width: "20px" }}
            whileInView={{ width: "75%" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <img src={leftImage} alt="alger" />
          </motion.div>
        </div>

        <div className="right">
          <motion.div
            className="image"
            initial={{ height: "20px" }}
            whileInView={{ height: "380px" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <img src={rightImage} alt="alger" />
          </motion.div>
          <motion.p
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            Chaque projet est conçu avec exigence, transparence et une écoute
            attentive de nos clients.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

export default Story;
