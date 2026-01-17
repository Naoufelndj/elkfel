import "./Header.css";
import { motion } from "framer-motion";

function Header({ title, title2, background }) {
  return (
    <section
      className="header"
      id="header"
      style={{
        background: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${background})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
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
