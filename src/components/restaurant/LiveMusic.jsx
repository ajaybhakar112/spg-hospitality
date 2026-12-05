import { Media } from "../spg/Shared";

const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function LiveMusic({ data }) {
  const photos = data.images.slice(0, 3);

  return (
    <section id="live" className="section live">
      <h2>{data.title}</h2>
      <p className="lead">{data.tagline}</p>

      <div className="live-grid">
        <div className="live-info">
          <ul className="live-days">
            {week.map((d) => {
              const on = data.days.includes(d);
              return (
                <li key={d} className={on ? "on" : ""} aria-label={on ? `${d}: live singing` : d}>
                  {d}
                </li>
              );
            })}
          </ul>
          {data.time && <p className="live-time">{data.time}</p>}
          <p className="live-text">{data.text}</p>
        </div>

        <div className="live-photos" style={{ "--n": photos.length }}>
          {photos.map((src, i) => (
            <figure key={i} className="live-photo">
              <Media src={src} label={`Live singing photo ${i + 1}`} />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}