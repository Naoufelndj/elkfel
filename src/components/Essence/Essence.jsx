import "./Essence.css";
import { motion } from "framer-motion";

function Essence() {
  return (
    <section className="essence" id="essence">
      <div className="container">
        <div className="left"></div>

        <div className="right">
          <div className="content">
            {/* Title from top */}
            <motion.h2
              initial={{ y: 30, x: "-150px", opacity: 0 }}
              whileInView={{ y: 0, x: "-150px", opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              Espaces où la vie prend sens
            </motion.h2>

            <motion.p
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            >
              Chaque résidence est pensée comme un équilibre entre architecture,
              lumière et bien être. Des lieux durables, élégants et intemporels,
              conçus pour accompagner chaque moment de vie.
            </motion.p>

            <motion.h3
              initial={{ x: 40, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            >
              "Le luxe discret à portée de main"
            </motion.h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Essence;
