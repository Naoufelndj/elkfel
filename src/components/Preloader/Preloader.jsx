import "./Preloader.css";
import { useEffect, useState } from "react";

import logo from "../../assets/logo/logo.webp";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleLoad = () => setLoading(false);
    window.addEventListener("load", handleLoad);

    return () => window.removeEventListener("load", handleLoad);
  }, []);

  if (!loading) return null;

  return (
    <div className="preloader">
      <div className="logo">
        <img src={logo} alt="elkfel" loading="lazy" />
      </div>
      <div className="spinner"></div>
    </div>
  );
}
