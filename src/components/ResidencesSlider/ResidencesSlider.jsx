import "./ResidencesSlider.css";
import { useContext, useState, useRef } from "react";
import { appContext } from "../../context/context";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import CustomCursor from "../CustomCursor/CustomCursor";

function ResidencesSlider() {
  const { residences } = useContext(appContext);
  const [cursorVisible, setCursorVisible] = useState(false);

  const autoplay = useRef(
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    })
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: false,
      dragFree: true,
      align: "start",
      skipSnaps: false,
    },
    [autoplay.current]
  );

  return (
    <>
      <CustomCursor visible={cursorVisible} />

      <section className="residences-slider" id="residences-slider">
        <div className="container">
          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {residences.map((residence, index) => (
                <motion.div
                  className="embla__slide"
                  key={residence.id}
                  onMouseEnter={() => setCursorVisible(true)}
                  onMouseLeave={() => setCursorVisible(false)}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={`/residence/${residence.id}`}>
                    <div className="residence-card">
                      <div className="residence-image">
                        <img
                          src={residence.images[0]}
                          alt={residence.name}
                          loading="lazy"
                        />
                        <div className="category">
                          <p>{residence.category}</p>
                        </div>
                      </div>

                      <div className="residence-content">
                        <h3>{residence.name}</h3>
                        <p className="residence-location">
                          {residence.location}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ResidencesSlider;
