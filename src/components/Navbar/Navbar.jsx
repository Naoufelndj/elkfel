import "./Navbar.css";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useLocation, Link } from "react-router-dom";

import logoDark from "../../assets/logo/logo.webp";
import logoLight from "../../assets/logo/logo-light.webp";

function Navbar() {
  const location = useLocation();
  const [showNavbar, setShowNavbar] = useState(true);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const specialPages = ["/property/", "/residence/"];
  const isSpecialPage = specialPages.some((path) =>
    location.pathname.startsWith(path)
  );

  useEffect(() => {
    let lastScroll = window.scrollY;

    if (isSpecialPage) {
      window.scrollTo(0, 0);
      lastScroll = 0;
      setScrollY(0);
    }

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll > lastScroll && currentScroll > 120) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }

      setScrollY(currentScroll);
      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isSpecialPage]);

  const navbarClasses = `navbar ${scrollY > 50 ? "scrolled" : ""} ${
    showNavbar ? "" : "hide"
  }`;

  return (
    <motion.header
      className={navbarClasses}
      initial={{ y: 0 }}
      animate={{ y: showNavbar ? "0%" : "-100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
    >
      {/* Logo */}
      <motion.div
        className="logo"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
      >
        <img
          src={isSpecialPage ? logoDark : scrollY > 50 ? logoDark : logoLight}
          alt="elkfel Immobilier"
        />
      </motion.div>

      {/* Hamburger for mobile */}
      <motion.div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        initial={false}
        animate={menuOpen ? "open" : "closed"}
      >
        <motion.span
          className="line top"
          style={{
            backgroundColor:
              menuOpen || scrollY > 50 ? "var(--text)" : "var(--white)",
          }}
          variants={{
            closed: { rotate: 0, y: 0 },
            open: { rotate: 45, y: 6 },
          }}
          transition={{ duration: 0.3 }}
        />
        <motion.span
          className="line bottom"
          style={{
            backgroundColor:
              menuOpen || scrollY > 50 ? "var(--text)" : "var(--white)",
          }}
          variants={{
            closed: { rotate: 0, y: 0 },
            open: { rotate: -45, y: -6 },
          }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>

      {/* Nav links */}
      <motion.ul
        className={`nav-links ${menuOpen ? "open" : ""}`}
        initial={false}
        animate={
          window.innerWidth <= 768 ? (menuOpen ? { x: 0 } : { x: "100%" }) : {} // desktop: no transform
        }
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {["/", "/about", "/properties", "/projets", "/contact"].map(
          (path, i) => (
            <li className="nav-item" key={i}>
              <Link
                to={path}
                onClick={() => setMenuOpen(false)}
                style={{ color: isSpecialPage ? "var(--black)" : undefined }}
              >
                {["Accueil", "À Propos", "Localités", "Projets", "Contact"][i]}
              </Link>
            </li>
          )
        )}
      </motion.ul>
    </motion.header>
  );
}

export default Navbar;
