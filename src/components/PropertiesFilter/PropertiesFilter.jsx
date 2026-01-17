import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import "./PropertiesFilter.css";

import searchIcon from "../../assets/icons/Localités/Filter/search-black.webp";
import arrowIcon from "../../assets/icons/Localités/Filter/arrow.webp";

function PropertiesFilter() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("Filtrer");
  const dropdownRef = useRef(null);

  const options = ["Tout", "Appartements", "Duplex", "Villas", "Studios"];

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <section className="properties-filter">
      <div className="container">
        {/* Search box – from left */}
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
            placeholder="Rechercher une localité..."
          />
          <button className="search-btn">
            <img src={searchIcon} alt="search" />
          </button>
        </motion.div>

        {/* Dropdown – from right */}
        <motion.div
          className="filter-dropdown"
          ref={dropdownRef}
          initial={{ x: 40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          <div className="custom-select">
            <button
              className={`select-btn ${isOpen ? "open" : ""}`}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              {selected}
              <img
                src={arrowIcon}
                className={`arrow ${isOpen ? "rotate" : ""}`}
                alt="arrow"
              />
            </button>

            <ul className={`options ${isOpen ? "show" : ""}`}>
              {options.map((option, i) => (
                <li
                  key={i}
                  onClick={() => {
                    setSelected(option);
                    setIsOpen(false);
                  }}
                >
                  {option}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default PropertiesFilter;
