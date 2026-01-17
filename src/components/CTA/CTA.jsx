import { motion } from "framer-motion";
import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";
import "./CTA.css";

function CTA({ title, desc, cta }) {
  const itemVariant = {
    hidden: { y: 50, opacity: 0 },
    visible: (i = 0) => ({
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, delay: i * 0.2, ease: "easeOut" },
    }),
  };

  return (
    <div className="cta">
      <motion.h1
        className="title"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
        variants={itemVariant}
      >
        {title}
      </motion.h1>

      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={1}
        variants={itemVariant}
      >
        {desc}
      </motion.p>

      <motion.div
        className="cta-actions"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={2}
        variants={itemVariant}
      >
        <button className="main-button">{cta}</button>
      </motion.div>

      <BackgroundTitle title={"Action"} />
    </div>
  );
}

export default CTA;
