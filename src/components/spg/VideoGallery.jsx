import { useState } from "react";
import { videos } from "../../data/spgContent";

export default function VideoGallery() {
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const current = videos[index];

  const choose = (i) => {
    setIndex(i);
    setAutoPlay(true);
  };

  return (
    <section id="videos" className="section">
      <h2>Our Story in Motion</h2>
      <p className="lead">Step into the kitchen, the table and the evening</p>

      <div className="vg-stage">
        <video
          key={current.src}
          className="vg-main"
          src={current.src}
          poster={current.poster}
          controls
          playsInline
          preload="metadata"
          autoPlay={autoPlay}
        />
      </div>

      <div className="vg-thumbs" role="list">
        {videos.map((v, i) => (
          <button
            key={v.src}
            role="listitem"
            className={i === index ? "vg-thumb active" : "vg-thumb"}
            onClick={() => choose(i)}
            aria-label={`Play ${v.title}`}
            aria-current={i === index}
          >
            {v.poster ? (
              <img src={v.poster} alt="" />
            ) : (
              <video src={`${v.src}#t=0.5`} preload="metadata" muted playsInline tabIndex={-1} />
            )}
            <span className="vg-play" aria-hidden="true">▶</span>
            <span className="vg-title">{v.title}</span>
          </button>
        ))}
      </div>
    </section>
  );
}