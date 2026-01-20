import "./Header.css";
import { motion } from "framer-motion";

function Header({ title, title2, video }) {
  return (
    <section className="header" id="header">
      <video
        className="header-video"
        src={video}
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="header-overlay" />

      <h1>
        <motion.span
          initial={{ x: -100, opacity: 0.5, scale: 0.8 }}
          animate={{ x: -50, opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {title}
        </motion.span>

        <br />

        <motion.span
          initial={{ x: 100, opacity: 0.5, scale: 0.8 }}
          animate={{ x: 50, opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          {title2}
        </motion.span>
      </h1>
    </section>
  );
}

export default Header;
