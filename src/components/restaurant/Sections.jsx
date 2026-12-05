import { useRef, useState } from "react";
import { Media } from "../spg/Shared";

export function SignatureDishes({ dishes }) {
  return (
    <section id="signature" className="section">
      <h2>Signature Dishes</h2>
      <p className="lead">Plates that define our table</p>
      <div className="dish-grid">
        {dishes.map((dish, i) => (
          <figure key={i} className="dish">
            <Media src={dish.image} label={dish.name || "Signature dish"} />
            <figcaption>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {dish.name && <h3>{dish.name}</h3>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export function Ambience({ images }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photos = images.filter(Boolean);

  const open = (i) => {
    setIndex(i);
    dialog.current.showModal();
  };
  const move = (step) =>
    setIndex((i) => (i + step + photos.length) % photos.length);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };

  return (
    <section id="ambience" className="section">
      <h2>Ambience</h2>
      <p className="lead">Step inside</p>

      <div className="mosaic">
        {photos.map((src, i) => (
          <button key={src} className="tile" onClick={() => open(i)}
            aria-label={`View ambience photo ${i + 1}`}>
            <Media src={src} label={`Ambience photo ${i + 1}`} />
          </button>
        ))}
      </div>

      <dialog ref={dialog} className="lightbox" onKeyDown={onKeyDown}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <img src={photos[index]} alt={`Ambience photo ${index + 1}`} />
        <button className="lb-btn lb-prev" onClick={() => move(-1)} aria-label="Previous photo">‹</button>
        <button className="lb-btn lb-next" onClick={() => move(1)} aria-label="Next photo">›</button>
        <button className="lb-btn lb-close" onClick={() => dialog.current.close()} aria-label="Close">✕</button>
        <span className="lb-count">{index + 1} / {photos.length}</span>
      </dialog>
    </section>
  );
}