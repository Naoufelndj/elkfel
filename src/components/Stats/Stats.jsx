import "./Stats.css";
import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import CountUp from "react-countup";

import localitésIcon from "../../assets/icons/stats/localités.webp";
import starIcon from "../../assets/icons/stats/star.webp";
import projetsIcon from "../../assets/icons/stats/projets.webp";
import awardIcon from "../../assets/icons/stats/award.webp";
import BackgroundTitle from "../BackgroundTitle/BackgroundTitle";

const stats = [
  {
    icon: localitésIcon,
    number: 49,
    text: "Appartements vendues",
    prefix: "+",
  },
  { icon: starIcon, number: 92, text: "Clients satisfaits", suffix: "%" },
  {
    icon: projetsIcon,
    number: 14,
    text: "Projets immobiliers",
    prefix: "+",
  },
  { icon: awardIcon, number: 5, text: "Ans dans l'immobilier", prefix: "+" },
];

function Stats() {
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <StatCard stat={stat} key={index} delay={index * 0.2} />
          ))}
        </div>
      </div>

      <BackgroundTitle title={"statistiques"} />
    </section>
  );
}

function StatCard({ stat, delay }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" }); // triggers slightly before fully visible
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <motion.div
      className="stat-card"
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
    >
      <div className="row">
        <div className="icon">
          <img src={stat.icon} alt={stat.text} loading="lazy" />
        </div>
        <h3>
          {startCount && (
            <CountUp
              start={0}
              end={stat.number}
              duration={3}
              prefix={stat.prefix || ""}
              suffix={stat.suffix || ""}
            />
          )}
        </h3>
      </div>
      <p>{stat.text}</p>
    </motion.div>
  );
}

export default Stats;
