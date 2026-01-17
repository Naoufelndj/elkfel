import "./CustomCursor.css";
import { useEffect, useState } from "react";

import arrow from "../../assets/icons/Cursor/arrow.webp";

export default function CustomCursor({ visible }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    document.addEventListener("mousemove", moveCursor);
    return () => document.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <div
      className={`custom-cursor ${visible ? "cursor-visible" : ""}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
    >
      <img src={arrow} alt="arrow" />
    </div>
  );
}
