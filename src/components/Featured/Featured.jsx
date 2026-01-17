import "./Featured.css";
import { useContext, useState } from "react";
import { appContext } from "../../context/context";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import SectionTitle from "../SectionTitle/SectionTitle";
import CustomCursor from "../CustomCursor/CustomCursor";

function Featured() {
  const { properties } = useContext(appContext);
  const [cursorVisible, setCursorVisible] = useState(false);

  const featuredProperties = properties.slice(0, 3);

  return (
    <>
      <CustomCursor visible={cursorVisible} />

      <section className="featured" id="featured">
        <SectionTitle title={"Localités en"} title2={"Vedette"} />

        <div className="container">
          <div className="properties-grid">
            {featuredProperties.map((property, index) => (
              <Link
                to={`/property/${property.id}`}
                key={property.id}
                className="property-link"
              >
                <motion.div
                  className="property-card"
                  onMouseEnter={() => setCursorVisible(true)}
                  onMouseLeave={() => setCursorVisible(false)}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.2,
                    ease: "easeOut",
                  }}
                >
                  <div className="property-image">
                    <img src={property.images[0]} alt={property.title} />
                    <div className="type">
                      <p>{property.type}</p>
                    </div>
                  </div>

                  <div className="property-content">
                    <h3>{property.title}</h3>
                    <p className="property-location">{property.location}</p>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>

          <motion.div
            className="cta-button"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          >
            <a href="/pages/localites.html" className="secondary-button">
              Voir toutes les localités
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Featured;
