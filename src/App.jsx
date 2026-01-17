import "./styles/global.css";
import "./styles/variables.css";

import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import ContextProvider from "./context/context";

import Main from "./pages/Main/Main";
import About from "./pages/About/About";
import Properties from "./pages/Properties/Properties";
import Projets from "./pages/Projets/Projets";
import Contact from "./pages/Contact/Contact";

import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";
import ResidenceDetails from "./pages/ResidenceDetails/ResidenceDetails";
import Cookies from "./components/Cookies/Cookies";
import Preloader from "./components/Preloader/Preloader";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";

function App() {
  const location = useLocation();

  return (
    <ContextProvider>
      {/* <Preloader /> */}

      <ScrollToTop />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Main />} />
          <Route path="/about" element={<About />} />
          <Route path="/properties" element={<Properties />} />
          <Route path="/projets" element={<Projets />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
          <Route path="/residence/:id" element={<ResidenceDetails />} />
        </Routes>
      </AnimatePresence>

      <Cookies />
    </ContextProvider>
  );
}

export default App;
