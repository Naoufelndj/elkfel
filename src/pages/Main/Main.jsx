import Hero from "../../components/Hero/Hero";
import Welcome from "../../components/Welcome/Welcome";
import Stats from "../../components/Stats/Stats";
import Featured from "../../components/Featured/Featured";
import Actions from "../../components/Actions/Actions";
import Layout from "../../layout/Layout";

function Main() {
  return (
    <Layout>
      <Hero />
      <Welcome />
      <Stats />
      <Featured />
      <Actions />
    </Layout>
  );
}

export default Main;
