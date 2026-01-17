import "./ResidencesFilter.css";
import { motion } from "framer-motion";

import searchIcon from "../../assets/icons/Localités/Filter/search-black.webp";

function ResidencesFilter() {
  return (
    <section className="residences-filter">
      <div className="container">
        <motion.div
          className="search-box"
          initial={{ x: -40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <input
            type="text"
            id="property-search"
            placeholder="Rechercher une résidence..."
          />
          <button className="search-btn">
            <img src={searchIcon} alt="search" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default ResidencesFilter;
