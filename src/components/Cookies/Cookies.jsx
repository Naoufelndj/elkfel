import { useEffect, useState } from "react";
import "./Cookies.css";

export default function Cookies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem("cookiesAccepted");
    if (!accepted) setVisible(true);
  }, []);

  const acceptCookies = () => {
    localStorage.setItem("cookiesAccepted", "true");
    setVisible(false);
  };

  const declineCookies = () => {
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="cookie-popup">
      <p>
        Nous utilisons des cookies pour améliorer votre expérience. En
        continuant, vous acceptez notre <a href="#">Politique de cookies</a>.
      </p>
      <div className="cookie-actions">
        <button className="btn secondary" onClick={declineCookies}>
          Refuser
        </button>
        <button className="btn primary" onClick={acceptCookies}>
          Accepter
        </button>
      </div>
    </div>
  );
}
