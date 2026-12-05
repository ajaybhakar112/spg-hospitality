import { founder, mission, vision } from "../../data/spgContent";
import { Media } from "./Shared";

export default function About() {
  return (
    <>
      <section id="about" className="section grid grid-2">
        <article className="card">
          <h2>Our Mission</h2>
          <p>{mission}</p>
        </article>
        <article className="card">
          <h2>Our Vision</h2>
          <p>{vision}</p>
        </article>
      </section>

      <section id="founder" className="section">
        <h2>About the Founder</h2>
        <div className="grid founder-grid">
          <Media src={founder.photo} label={founder.name} className="founder-photo" />
          <div>
            <h3>{founder.name}</h3>
            <h4>{founder.role}</h4>
            <p className="bio">{founder.bio}</p>
            <ul className="timeline">
              {founder.experience.map((job) => (
                <li key={job.period}>
                  <h4>{job.period}</h4>
                  <p><strong>{job.role}</strong>, {job.place}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {founder.gallery.map((src, i) => (
          <Media key={i} src={src} label={`${founder.name} at work`} className="founder-wide" />
        ))}
      </section>
    </>
  );
}