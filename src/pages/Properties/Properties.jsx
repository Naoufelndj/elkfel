import "./Properties.css";
import Layout from "../../layout/Layout";

import heroVideo from "../../assets/videos/header/localités.mp4";

import Header from "../../components/Header/Header";
import PropertiesFilter from "../../components/PropertiesFilter/PropertiesFilter";
import PropertiesSlider from "../../components/PropertiesSlider/PropertiesSlider";
import Vision from "../../components/Vision/Vision";
import CTA from "../../components/CTA/CTA";

function Properties() {
  return (
    <div className="properties">
      <Layout>
        <Header title={"Localités"} title2={"Elégantes"} video={heroVideo} />
        <PropertiesFilter />
        <PropertiesSlider />
        <Vision />
        <CTA
          title={"Votre futur commence ici"}
          desc={
            "De la vision à la réalisation, nous vous accompagnons à chaque étape."
          }
          cta={"Nous contacter"}
        />
      </Layout>
    </div>
  );
}

export default Properties;
