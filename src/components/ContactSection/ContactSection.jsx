import "./ContactSection.css";
import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "emailjs-com";

import locationIcon from "../../assets/icons/Contact/location-white.webp";
import callIcon from "../../assets/icons/Contact/call.webp";
import emailIcon from "../../assets/icons/Contact/email.webp";
import timeIcon from "../../assets/icons/Contact/time.webp";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { x: -40, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    purpose: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .send(
        "service_55gt2yo",
        "template_cacm4zb",
        {
          name: form.name,
          email: form.email,
          purpose: form.purpose,
          message: form.message,
          title: "Nouveau message d'un client",
        },
        "GoMotNEGa6q0l6lxh",
      )
      .then(
        () => {
          setLoading(false);
          alert("Message envoyé avec succès!");
          setForm({ name: "", email: "", message: "" });
        },
        (err) => {
          setLoading(false);
          alert("Erreur lors de l'envoi");
          console.error(err);
        },
      );
  };

  return (
    <section className="contact-section" id="contact-form">
      <div className="contact-container">
        {/* LEFT SIDE – staggered from left */}
        <motion.div
          className="contact-info"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
        >
          <motion.h2 variants={itemVariants}>Entrons en contact</motion.h2>

          <motion.div className="info-box" variants={itemVariants}>
            <div className="icon">
              <img src={locationIcon} alt="location" />
            </div>
            <p>
              Bt BA - 1er étage, immeuble de province, Bir Mourad Raïs, Alger
            </p>
          </motion.div>

          <motion.div className="info-box" variants={itemVariants}>
            <div className="icon">
              <img src={callIcon} alt="call" />
            </div>
            <p>0550 54 50 56 / 0561 63 99 85</p>
          </motion.div>

          <motion.div className="info-box" variants={itemVariants}>
            <div className="icon">
              <img src={emailIcon} alt="email" />
            </div>
            <p>elkfelpromption@gmail.com</p>
          </motion.div>

          <motion.div className="info-box" variants={itemVariants}>
            <div className="icon">
              <img src={timeIcon} alt="time" />
            </div>
            <p>Sam-Jeu: 9h-16h30 - Ven: Fermé</p>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE – form */}
        <div className="contact-form-wrapper">
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-field input-field">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
                <label className="input-label">
                  <span className="input-placeholder">Nom complet</span>
                </label>
              </div>

              <div className="form-field input-field">
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
                <label className="input-label">
                  <span className="input-placeholder">Adresse email</span>
                </label>
              </div>
            </div>

            <div className="form-field select-field">
              <select
                name="purpose"
                value={form.purpose}
                onChange={handleChange}
                required
              >
                <option value="" disabled hidden>
                  Objet de la demande
                </option>
                <option value="contact">contact</option>
                <option value="buy">Acheter</option>
                <option value="sell">Vendre</option>
              </select>
            </div>

            <div className="form-field input-field textarea-field">
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                required
              ></textarea>
              <label className="input-label">
                <span className="input-placeholder">Votre message</span>
              </label>
            </div>

            <button
              className="secondary-button submit-button"
              type="submit"
              disabled={loading}
            >
              {loading ? "Envoi..." : "Envoyer un message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;
