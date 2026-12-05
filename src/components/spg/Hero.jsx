import { useRef, useState } from "react";

export default function Hero({ onReserve }) {
  const video = useRef(null);
  const [message, setMessage] = useState("");

  const play = () => {
    video.current.play().catch(() =>
      setMessage("Could not play the video. Check public/founder.mp4.")
    );
  };

  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <h1>Asian Indian Seafood, Redefined</h1>
        <span className="hero-rule" aria-hidden="true" />
        <p>SPG Hospitality, the parent brand behind The Secret Plate and Mantoou.</p>
        <div>
          <button className="btn btn-gold" onClick={onReserve}>Reserve a Table</button>
          <button className="btn btn-outline" onClick={play}>▶ Watch Our Founder's Story</button>
          <a className="btn btn-outline hero-link" href="#brands">Explore Our Brands</a>
        </div>
        <p role="status">{message}</p>
      </div>

      <div className="hero-frame">
        <video ref={video} className="media hero-media" src="/founder.mp4"
          controls playsInline preload="metadata" />
      </div>
    </section>
  );
}