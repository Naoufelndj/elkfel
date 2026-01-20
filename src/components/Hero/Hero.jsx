import "./Hero.css";
import { motion } from "framer-motion";

import facebookIcon from "../../assets/icons/Social/facebook.webp";
import facebookGoldIcon from "../../assets/icons/Social/facebook-gold.webp";
import instaIcon from "../../assets/icons/Social/insta.webp";
import instaGoldIcon from "../../assets/icons/Social/insta-gold.webp";

import callIcon from "../../assets/icons/Contact/call.webp";
import callGoldIcon from "../../assets/icons/Contact/call-gold.webp";
import whatsappIcon from "../../assets/icons/Contact/whatsapp.webp";
import whatsappGoldIcon from "../../assets/icons/Contact/whatsapp-gold.webp";
import emailIcon from "../../assets/icons/Contact/email.webp";
import emailGoldIcon from "../../assets/icons/Contact/email-gold.webp";

function Hero() {
  return (
    <section className="hero" id="home">
      <video
        className="hero-video"
        autoPlay
        muted
        loop
        playsInline
        loading="lazy"
        preload="metadata"
      >
        <source src="/videos/myhero.mp4" type="video/mp4" />
      </video>

      <div className="content">
        <h1>
          {"ELFKEL".split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 1 + index * 0.05,
                duration: 0.6,
                ease: "easeOut",
              }}
              style={{ display: "inline-block" }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <h2>
          {"Promotion Immobiliere".split("").map((char, index) => (
            <motion.span
              key={index}
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                delay: 1 + index * 0.03,
                duration: 0.5,
                ease: "easeOut",
              }}
              style={{ display: "inline-block", whiteSpace: "pre" }}
            >
              {char}
            </motion.span>
          ))}
        </h2>

        <motion.a
          href="#contact"
          className="main-button"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
        >
          Découvrir
        </motion.a>
      </div>

      <motion.div
        className="social"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <motion.a
          href="https://www.facebook.com/profile.php?id=61579367711998"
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

        <motion.a
          href="https://www.instagram.com/elkfelpromotionimmobiliere/"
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

      <motion.div
        className="contact"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <motion.a
          href="tel:+213561639985"
          className="contact-link"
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

        <motion.a
          href="https://wa.me/213561639985"
          className="contact-link"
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

        <motion.a
          href="mailto:elkfelpromotion@gmail.com"
          className="contact-link"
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
    </section>
  );
}

export default Hero;
