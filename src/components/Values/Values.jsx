import "./Values.css";
import { motion, useAnimation } from "framer-motion";
import { useRef, useEffect } from "react";

import sustainabilityIcon from "../../assets/icons/About/Values/sustainability.webp";
import designIcon from "../../assets/icons/About/Values/design.webp";
import communityIcon from "../../assets/icons/About/Values/community.webp";
import innovationIcon from "../../assets/icons/About/Values/innovation.webp";

const values = [
  {
    id: "1",
    icon: sustainabilityIcon,
    title: "Sustainability",
    description:
      "Eco-friendly designs and modern materials for a better future.",
  },
  {
    id: "2",
    icon: designIcon,
    title: "Design",
    description:
      "Elegant architecture and premium living spaces tailored to you.",
  },
  {
    id: "3",
    icon: communityIcon,
    title: "Community",
    description: "Creating spaces that foster connection and belonging.",
  },
  {
    id: "4",
    icon: innovationIcon,
    title: "Innovation",
    description: "Smart solutions for everyday living and modern lifestyles.",
  },
];

const cardVariant = {
  hidden: { y: 60, opacity: 0 },
  visible: (i = 1) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, delay: i * 0.2, ease: "easeOut" },
  }),
  // removed exit
};

function Values() {
  return (
    <section className="values">
      <div className="container">
        {values.map((value, index) => (
          <ValueCard key={value.id} value={value} custom={index} />
        ))}
      </div>
    </section>
  );
}

function ValueCard({ value, custom }) {
  const ref = useRef(null);
  const controls = useAnimation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          controls.start("visible");
        }
        // removed else branch so it won't trigger exit
      },
      {
        root: null,
        rootMargin: "-25% 0px -25% 0px",
        threshold: 0,
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [controls]);

  return (
    <motion.div
      className="card"
      ref={ref}
      variants={cardVariant}
      initial="hidden"
      animate={controls}
      custom={custom}
    >
      <div className="icon">
        <img src={value.icon} alt={value.title} />
      </div>
      <div className="content">
        <h3>{value.title}</h3>
        <p>{value.description}</p>
      </div>
    </motion.div>
  );
}

export default Values;
