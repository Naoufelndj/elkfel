import Header from "../../components/Header/Header";
import Layout from "../../layout/Layout";

import heroBackground from "../../assets/images/Contact/hero.webp";
import ContactForm from "../../components/ContactSection/ContactSection";
import ContactActions from "../../components/ContactActions/ContactActions";
import Map from "../../components/Map/Map";

function Contact() {
  return (
    <Layout>
      <Header
        title={"Restons"}
        title2={"Connectés"}
        background={heroBackground}
      />
      <ContactForm />
      <ContactActions />
      <Map />
    </Layout>
  );
}

export default Contact;
