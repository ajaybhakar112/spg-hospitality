import { useEffect, useState } from "react";
import { Media } from "../spg/Shared";

export default function HeroCarousel({ images, title, subtitle, onReserve }) {
  const [index, setIndex] = useState(0);
  const move = (step) => setIndex((i) => (i + step + images.length) % images.length);

  useEffect(() => {
    const timer = setTimeout(() => setIndex((i) => (i + 1) % images.length), 2000);
    return () => clearTimeout(timer);
  }, [index, images.length]);

  return (
    <section id="home" className="carousel">
      {images.map((src, i) => (
        <div key={i} className={i === index ? "slide show" : "slide"} aria-hidden={i !== index}>
          <Media src={src} label={`Food Photo ${i + 1}`} />
        </div>
      ))}
      <div className="carousel-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="row">
          <button className="btn btn-gold" onClick={onReserve}>Reserve Table</button>
          <a className="btn btn-outline" href="#menu">View Menu</a>
        </div>
      </div>
      <button className="arrow left" onClick={() => move(-1)} aria-label="Previous image">‹</button>
      <button className="arrow right" onClick={() => move(1)} aria-label="Next image">›</button>
    </section>
  );
}