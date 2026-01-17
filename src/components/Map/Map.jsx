import "./Map.css";

function Map() {
  return (
    <section className="map" id="map">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3196.7037!2d3.0587!3d36.7538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128fad05b017363d%3A0x54fb5f8b7ca3b9d9!2sBir%20Mourad%20Ra%C3%AFs%2C%20Alger!5e0!3m2!1sfr!2sdz!4v1635789012345!5m2!1sfr!2sdz"
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
      ></iframe>
    </section>
  );
}

export default Map;
