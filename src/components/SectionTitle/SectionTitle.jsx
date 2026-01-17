import "./SectionTitle.css";
import { motion } from "framer-motion";

function SectionTitle({ title, title2 }) {
  return (
    <div className="section-title">
      <h2>
        <motion.span
          initial={{ x: -50, opacity: 0, scale: 0.95 }}
          whileInView={{ x: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {title}
        </motion.span>
        <br />
        <motion.span
          initial={{ x: 50, opacity: 0, scale: 0.95 }}
          whileInView={{ x: 0, opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.1 }}
        >
          {title2}
        </motion.span>
      </h2>
    </div>
  );
}

export default SectionTitle;
