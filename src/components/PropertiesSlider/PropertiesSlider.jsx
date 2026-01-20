import "./PropertiesSlider.css";
import { useContext, useState, useRef } from "react";
import { appContext } from "../../context/context";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import CustomCursor from "../CustomCursor/CustomCursor";

import arrowLeft from "../../assets/icons/Localités/arrow-left.webp";
import arrowLightLeft from "../../assets/icons/Localités/arrow-left-light.webp";
import arrowRight from "../../assets/icons/Localités/arrow-right.webp";
import arrowLightRight from "../../assets/icons/Localités/arrow-right-light.webp";

function PropertiesSlider() {
  const { properties } = useContext(appContext);
  const [cursorVisible, setCursorVisible] = useState(false);

  const autoplay = useRef(
    Autoplay({
      delay: 3500,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
    }),
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: false,
      dragFree: true,
      align: "start",
      skipSnaps: false,
    },
    [autoplay.current],
  );

  const scrollPrev = () => {
    if (emblaApi) emblaApi.scrollPrev();
  };

  const scrollNext = () => {
    if (emblaApi) emblaApi.scrollNext();
  };

  return (
    <>
      <CustomCursor visible={cursorVisible} />

      <section className="localites-slider" id="localites-slider">
        <div className="container">
          <div className="embla__arrows">
            <button
              className="embla__arrow embla__arrow--prev"
              onClick={scrollPrev}
              aria-label="Previous slide"
            >
              <img className="arrow arrow--dark" src={arrowLeft} alt="prev" />
              <img
                className="arrow arrow--light"
                src={arrowLightLeft}
                alt="prev"
              />
            </button>

            <button
              className="embla__arrow embla__arrow--next"
              onClick={scrollNext}
              aria-label="Next slide"
            >
              <img className="arrow arrow--dark" src={arrowRight} alt="next" />
              <img
                className="arrow arrow--light"
                src={arrowLightRight}
                alt="next"
              />
            </button>
          </div>

          <div className="embla" ref={emblaRef}>
            <div className="embla__container">
              {properties.map((property, index) => (
                <motion.div
                  className="embla__slide"
                  key={property.id}
                  onMouseEnter={() => setCursorVisible(true)}
                  onMouseLeave={() => setCursorVisible(false)}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Link to={`/property/${property.id}`}>
                    <div className="property-card">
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

export default PropertiesSlider;
