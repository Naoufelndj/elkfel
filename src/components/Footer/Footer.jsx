import "./Footer.css";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import logo from "../../assets/logo/logo.webp";

import facebookIcon from "../../assets/icons/Social/facebook-black.webp";
import facebookGoldIcon from "../../assets/icons/Social/facebook-gold.webp";
import instaIcon from "../../assets/icons/Social/insta-black.webp";
import instaGoldIcon from "../../assets/icons/Social/insta-gold.webp";

import callIcon from "../../assets/icons/Contact/call-gold.webp";
import emailIcon from "../../assets/icons/Contact/email-gold.webp";
import locationIcon from "../../assets/icons/Contact/location.webp";
import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";

const leftVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: (i = 1) => ({
    opacity: 1,
    x: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const rightVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        {/* LEFT SIDE */}
        <motion.div
          className="left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div className="logo" custom={0} variants={leftVariants}>
            <img src={logo} alt="elkfel" />
          </motion.div>

          <motion.p className="slogan" custom={1} variants={leftVariants}>
            Nous créons des espaces de vie raffinés, alliant design moderne,
            confort optimisé et responsabilité durable.
          </motion.p>

          <motion.div
            className="social"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            {[
              {
                icon: facebookIcon,
                iconGold: facebookGoldIcon,
                href: "https://www.facebook.com/profile.php?id=61579367711998",
              },
              {
                icon: instaIcon,
                iconGold: instaGoldIcon,
                href: "https://www.instagram.com/elkfelpromotionimmobiliere/",
              },
            ].map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                className="social-link"
                initial="initial"
                whileHover="hovered"
              >
                <motion.div
                  className="icon-front"
                  variants={{ initial: { y: 0 }, hovered: { y: "-100%" } }}
                >
                  <img src={social.icon} alt="" loading="lazy" />
                </motion.div>
                <motion.div
                  className="icon-back"
                  variants={{ initial: { y: "100%" }, hovered: { y: 0 } }}
                >
                  <img src={social.iconGold} alt="" loading="lazy" />
                </motion.div>
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          className="right"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.ul
            className="quick-links nav"
            custom={3}
            variants={rightVariants}
          >
            <li>
              <Link to="/">Accueil</Link>
            </li>
            <li>
              <Link to="/about">À Propos</Link>
            </li>
            <li>
              <Link to="/localites">Localités</Link>
            </li>
            <li>
              <Link to="/projets">Projets</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </motion.ul>

          <motion.ul
            className="quick-links info"
            custom={4}
            variants={rightVariants}
          >
            <li>
              <img src={callIcon} alt="call" />
              <a href="tel:0550545056">0550545056</a> /{" "}
              <a href="tel:0561639985">0561639985</a>
            </li>
            <li>
              <img src={emailIcon} alt="email" />
              <a href="mailto:elkfelpromotion@gmail.com">
                elkfelpromotion@gmail.com
              </a>
            </li>
            <li>
              <img src={locationIcon} alt="location" />
              <a
                href="https://www.google.com/maps/place/Bir+Mourad+Raïs,+Alger"
                target="_blank"
                rel="noopener noreferrer"
              >
                Bt BA - 1er étage, immeuble de province, Bir Mourad Raïs, Alger
              </a>
            </li>
          </motion.ul>
        </motion.div>

        <BackgroundTitle title={"Contact"} />
      </div>

      {/* BOTTOM */}
      <motion.div
        className="bottom"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <p>© 2025 ELKFEL Promotion. Tous droits réservés.</p>

        <ul>
          {["Terms of service", "Privacy policy", "Cookies"].map((t, i) => (
            <li key={i}>
              <a href="#">{t}</a>
            </li>
          ))}
        </ul>
      </motion.div>
    </footer>
  );
}

export default Footer;
