import "./Welcome.css";
import { motion } from "framer-motion";
import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";

function Welcome() {
  return (
    <section className="welcome" id="welcome">
      <motion.div
        className="content"
        initial={{ opacity: 0, x: -100, scale: 0.8 }}
        whileInView={{ opacity: 1, x: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p>
          Découvrez <span>l'art</span> de <i>vivre</i> dans des{" "}
          <i>résidences</i> de luxe, conçues avec <span>élégance</span>,{" "}
          <i>confort</i> et innovation <i>pour</i> un quotidien{" "}
          <span>exceptionnel</span>.
        </p>
      </motion.div>

      <BackgroundTitle title="Bienvenue" />
    </section>
  );
}

export default Welcome;
