import "./ResidenceDetails.css";
import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { appContext } from "../../context/context";

import Layout from "../../layout/Layout";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { motion } from "framer-motion";
import CustomCursor from "../../components/CustomCursor/CustomCursor";

import locationIcon from "../../assets/icons/Contact/location-white.webp";
import buildingIcon from "../../assets/icons/stats/projets-white.webp";

import contactImg from "../../assets/images/Contact/Contact.webp";

function ResidenceDetails() {
  const { residences } = useContext(appContext);
  const { id } = useParams();
  const [cursorVisible, setCursorVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, []);

  const residence = residences.find((r) => r.id === id);
  if (!residence) return <p>Résidence non trouvée!</p>;

  // Variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };
  const fadeLeft = {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <Layout>
      <CustomCursor visible={cursorVisible} />

      <div className="residence-details">
        {/* TITLE */}
        <motion.h2
          className="title"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.8 }}
        >
          {residence.name}
        </motion.h2>

        {/* THUMBNAIL & CONTACT */}
        <motion.div
          className="thumbnail"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <div className="image">
            <img src={residence.images[0]} alt={residence.name} />
          </div>
          <Link to={"/contact"}>
            <div
              className="contact"
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
            >
              <img src={contactImg} alt="contactez-nous" />
            </div>
          </Link>
        </motion.div>

        {/* ROW CARDS */}
        <motion.div
          className="row"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeLeft}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="location card">
            <div className="icon">
              <img src={locationIcon} alt="location" />
            </div>
            <div className="content">
              <p>Localisation</p>
              <h3>{residence.location}</h3>
            </div>
          </div>

          <div className="type card">
            <div className="icon">
              <img src={buildingIcon} alt="building" />
            </div>
            <div className="content">
              <p>Catégorie</p>
              <h3>{residence.category}</h3>
            </div>
          </div>
        </motion.div>

        {/* INFORMATION SECTION */}
        <motion.div
          className="informations"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="left specs">
            <div className="spec">
              <h3>{residence.year}</h3>
              <p>Année</p>
            </div>
            <div className="spec">
              <h3>{residence.status}</h3>
              <p>Statut</p>
            </div>
            <div className="spec">
              <h3>Sur Demande</h3>
              <p>Prix</p>
            </div>
          </div>

          <div className="right">
            <p className="descs">{residence.description}</p>
            <ul className="features">
              {residence.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* GALLERY */}
        <motion.div
          className="property-gallery"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h3>Galerie</h3>
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            slidesPerView={2}
            spaceBetween={20}
            navigation
            pagination={{ type: "fraction" }}
            speed={900}
            loop
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
            }}
          >
            {residence.images.map((img, i) => (
              <SwiperSlide key={i}>
                <div className="gallery-image">
                  <img src={img} alt={`gallery-${i}`} />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </Layout>
  );
}

export default ResidenceDetails;
