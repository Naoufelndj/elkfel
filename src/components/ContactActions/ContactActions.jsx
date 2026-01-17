import "./ContactActions.css";
import { motion } from "framer-motion";

import callIcon from "../../assets/icons/Contact/call-black.webp";
import callGoldIcon from "../../assets/icons/Contact/call-gold.webp";
import whatsappIcon from "../../assets/icons/Contact/whatsapp-black.webp";
import whatsappGoldIcon from "../../assets/icons/Contact/whatsapp-gold.webp";
import emailIcon from "../../assets/icons/Contact/email-black.webp";
import emailGoldIcon from "../../assets/icons/Contact/email-gold.webp";

import facebookIcon from "../../assets/icons/Social/facebook-black.webp";
import facebookGoldIcon from "../../assets/icons/Social/facebook-gold.webp";
import instaIcon from "../../assets/icons/Social/insta-black.webp";
import instaGoldIcon from "../../assets/icons/Social/insta-gold.webp";

import SectionTitle from "../SectionTitle/SectionTitle";

/* ===== Animation Variants ===== */

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    y: 40,
    opacity: 0,
  },
  show: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

function ContactActions() {
  return (
    <section className="contact-actions">
      <SectionTitle title={"Ou contactez"} title2={"nous directement"} />

      <div className="container">
        {/* ===== CONTACT ACTIONS ===== */}
        <motion.div
          className="contact"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Call */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="https://www.facebook.com/elkfelpromotion"
              className="social-link"
              initial="initial"
              whileHover="hovered"
            >
              <motion.div
                className="icon-front"
                variants={{
                  initial: { y: 0 },
                  hovered: { y: "-100%" },
                }}
              >
                <img src={callIcon} alt="call" loading="lazy" />
              </motion.div>

              <motion.div
                className="icon-back"
                variants={{
                  initial: { y: "100%" },
                  hovered: { y: 0 },
                }}
              >
                <img src={callGoldIcon} alt="call" loading="lazy" />
              </motion.div>
            </motion.a>
          </motion.div>

          {/* WhatsApp */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="https://www.instagram.com/elkfelpromotion"
              className="social-link"
              initial="initial"
              whileHover="hovered"
            >
              <motion.div
                className="icon-front"
                variants={{
                  initial: { y: 0 },
                  hovered: { y: "-100%" },
                }}
              >
                <img src={whatsappIcon} alt="whatsapp" loading="lazy" />
              </motion.div>

              <motion.div
                className="icon-back"
                variants={{
                  initial: { y: "100%" },
                  hovered: { y: 0 },
                }}
              >
                <img src={whatsappGoldIcon} alt="whatsapp" loading="lazy" />
              </motion.div>
            </motion.a>
          </motion.div>

          {/* Email */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="https://www.facebook.com/elkfelpromotion"
              className="social-link"
              initial="initial"
              whileHover="hovered"
            >
              <motion.div
                className="icon-front"
                variants={{
                  initial: { y: 0 },
                  hovered: { y: "-100%" },
                }}
              >
                <img src={emailIcon} alt="email" loading="lazy" />
              </motion.div>

              <motion.div
                className="icon-back"
                variants={{
                  initial: { y: "100%" },
                  hovered: { y: 0 },
                }}
              >
                <img src={emailGoldIcon} alt="email" loading="lazy" />
              </motion.div>
            </motion.a>
          </motion.div>
        </motion.div>

        <div className="line"></div>

        {/* ===== SOCIAL LINKS ===== */}
        <motion.div
          className="social"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* Facebook */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="https://www.facebook.com/elkfelpromotion"
              className="social-link"
              initial="initial"
              whileHover="hovered"
            >
              <motion.div
                className="icon-front"
                variants={{
                  initial: { y: 0 },
                  hovered: { y: "-100%" },
                }}
              >
                <img src={facebookIcon} alt="facebook" loading="lazy" />
              </motion.div>

              <motion.div
                className="icon-back"
                variants={{
                  initial: { y: "100%" },
                  hovered: { y: 0 },
                }}
              >
                <img src={facebookGoldIcon} alt="facebook" loading="lazy" />
              </motion.div>
            </motion.a>
          </motion.div>

          {/* Instagram */}
          <motion.div variants={itemVariants}>
            <motion.a
              href="https://www.instagram.com/elkfelpromotion"
              className="social-link"
              initial="initial"
              whileHover="hovered"
            >
              <motion.div
                className="icon-front"
                variants={{
                  initial: { y: 0 },
                  hovered: { y: "-100%" },
                }}
              >
                <img src={instaIcon} alt="instagram" loading="lazy" />
              </motion.div>

              <motion.div
                className="icon-back"
                variants={{
                  initial: { y: "100%" },
                  hovered: { y: 0 },
                }}
              >
                <img src={instaGoldIcon} alt="instagram" loading="lazy" />
              </motion.div>
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default ContactActions;
