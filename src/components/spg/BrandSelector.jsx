import { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { brands } from "../../data/restaurantBranches";
import { Media } from "./Shared";
import PlaylistVideo from "./PlaylistVideo";

const hasArt = (brand) => brand.id === "the-secret-plate" || Boolean(brand.image);

function BrandArt({ brand }) {
  if (brand.id === "the-secret-plate") return <PlaylistVideo />;
  if (brand.image) return <Media src={brand.image} label={`${brand.name} photo`} />;
  // No photo yet: show the logo on a framed panel instead of an empty box
  return (
    <div className="brand-soon">
      {brand.logo && <img src={brand.logo} alt={`${brand.name} logo`} />}
    </div>
  );
}

export default function BrandSelector() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="brands" className="section">
      <h2>Our Brands</h2>
      <p className="lead">Each with its own character, one standard of hospitality</p>

      <div className="brand-showcase">
        {brands.map((b) => {
          const open = selected === b.id;
          return (
            <article key={b.id} className={`brand brand-${b.id}`}>
              <div className="brand-frame">
                <BrandArt brand={b} />
              </div>

              {hasArt(b) && b.logo && (
                <img className="brand-badge" src={b.logo} alt={`${b.name} logo`} />
              )}

              <h3>{b.name}</h3>
              <p className="brand-intro">{b.intro}</p>

              <button
                className="btn btn-outline"
                aria-expanded={open}
                aria-controls={`branches-${b.id}`}
                onClick={() => setSelected(open ? null : b.id)}
              >
                {open ? "Hide Branches ↑" : "Explore Brand ↓"}
              </button>

              {open && (
                <div className="branch-panel" id={`branches-${b.id}`}>
                  <h4>Choose a branch</h4>
                  <div className="branch-list">
                    {b.branches.map((br) =>
                      br.live ? (
                        <Link key={br.id} className="branch-chip live" to={`/${b.id}/${br.id}`}>
                          <MapPin size={16} aria-hidden="true" />
                          {br.name}
                        </Link>
                      ) : (
                        <span key={br.id} className="branch-chip soon">
                          {br.name} · Coming soon
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}