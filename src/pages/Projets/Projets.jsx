import "./Projets.css";

import heroBackground from "../../assets/images/Projets/hero.webp";

import Header from "../../components/Header/Header";
import Layout from "../../layout/Layout";
import ResidencesSlider from "../../components/ResidencesSlider/ResidencesSlider";
import ResidencesFilter from "../../components/ResidencesFilter/ResidencesFilter";
import CTA from "../../components/CTA/CTA";
import Essence from "../../components/Essence/Essence";
import Brochure from "../../components/Brochure/Brochure";

function Projets() {
  return (
    <div className="projets">
      <Layout>
        <Header
          title={"Espaces"}
          title2={"Résidentiels"}
          background={heroBackground}
        />
        <ResidencesFilter />
        <ResidencesSlider />
        <Essence />
        <Brochure />
        <CTA
          title={"Trouvez votre résidence idéale"}
          desc={
            "De la sélection à la visite, nous vous accompagnons à chaque étape."
          }
          cta={"Contactez Nous"}
        />
      </Layout>
    </div>
  );
}

export default Projets;
