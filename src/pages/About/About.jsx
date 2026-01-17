import "./About.css";

import Header from "../../components/Header/Header";
import Layout from "../../layout/Layout";

import heroBackground from "../../assets/images/About/hero.webp";

import Story from "../../components/Story/Story";
import Values from "../../components/Values/Values";
import Team from "../../components/Team/Team";
import CTA from "../../components/CTA/CTA";
import Services from "../../components/Services/Services";

function About() {
  return (
    <div className="about">
      <Layout>
        <Header
          title={"À propos"}
          title2={"d'ELKFEL"}
          background={heroBackground}
        />
        <Story />
        <Values />
        <Services />
        <Team />
        <CTA
          title={"Prêt à concrétiser votre projet ?"}
          desc={
            "Nous accompagnons chaque client avec passion et expertise pour créer des espaces uniques."
          }
          cta={"Contactez-nous"}
        />
      </Layout>
    </div>
  );
}

export default About;
