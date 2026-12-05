import { useState } from "react";

const videos = ["/opening-logo.mp4", "/reel.mp4"];

export default function PlaylistVideo() {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((i) => (i + 1) % videos.length);

  return (
    <video
      className="media brand-video"
      src={videos[index]}
      autoPlay
      muted
      playsInline
      controls
      onEnded={next}
      onError={() => setIndex(0)}
    />
  );
}