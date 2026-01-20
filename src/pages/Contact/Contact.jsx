import Header from "../../components/Header/Header";
import Layout from "../../layout/Layout";

import heroVideo from "../../assets/videos/header/contact.mp4";

import ContactForm from "../../components/ContactSection/ContactSection";
import ContactActions from "../../components/ContactActions/ContactActions";
import Map from "../../components/Map/Map";

function Contact() {
  return (
    <Layout>
      <Header title={"Restons"} title2={"Connectés"} video={heroVideo} />
      <ContactForm />
      <ContactActions />
      <Map />
    </Layout>
  );
}

export default Contact;
