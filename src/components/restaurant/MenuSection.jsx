import { useState } from "react";
import { Media } from "../spg/Shared";

const rupees = (price) =>
  price.split("/").map((p) => `₹${p.trim()}`).join(" / ");

export default function MenuSection({ menu, pages = [] }) {
  // Mantoou still has the "[Category]" placeholder menu, so it keeps showing menu images.
  const ready = menu.length > 0 && !menu[0].category?.startsWith("[");
  const [activeId, setActiveId] = useState(ready ? menu[0].id : null);
  const [showOriginal, setShowOriginal] = useState(false);

  const originals = pages.length > 0 && (
    <div className="grid grid-2 menu-originals">
      {pages.map((src, i) => (
        <a key={i} href={src ?? undefined} target="_blank" rel="noreferrer">
          <Media src={src} label={`Menu page ${i + 1}`} className="menu-page" />
        </a>
      ))}
    </div>
  );

  if (!ready) {
    return (
      <section id="menu" className="menu-band">
        <div className="menu-inner">
          <h2 className="menu-title">Our Menu</h2>
          {originals}
        </div>
      </section>
    );
  }

  const active = menu.find((c) => c.id === activeId) ?? menu[0];

  const onKeyDown = (e) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    const i = menu.findIndex((c) => c.id === active.id);
    const next = menu[(i + step + menu.length) % menu.length];
    setActiveId(next.id);
    document.getElementById(`tab-${next.id}`)?.focus();
  };

  return (
    <section id="menu" className="menu-band">
      <div className="menu-inner">
        <h2 className="menu-title">Our Menu</h2>

        <div className="menu-tabs" role="tablist" aria-label="Menu categories" onKeyDown={onKeyDown}>
          {menu.map((c) => (
            <button
              key={c.id}
              id={`tab-${c.id}`}
              role="tab"
              className="menu-tab"
              aria-selected={c.id === active.id}
              aria-controls={`panel-${c.id}`}
              tabIndex={c.id === active.id ? 0 : -1}
              onClick={() => setActiveId(c.id)}
            >
              {c.tab}
            </button>
          ))}
        </div>

        <div className="menu-panel" role="tabpanel" id={`panel-${active.id}`} aria-labelledby={`tab-${active.id}`}>
          <h3>{active.title}</h3>
          {active.intro && <p className="menu-intro">{active.intro}</p>}

          <ul className="menu-list">
            {active.items.map((item) => (
              <li key={item.name} className="menu-row">
                <div className="menu-line">
                  <span
                    className={`menu-dot ${item.veg ? "veg" : "nonveg"}`}
                    role="img"
                    aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
                  />
                  <span className="menu-name">{item.name}</span>
                  <span className="menu-leader" aria-hidden="true" />
                  <span className="menu-price">{rupees(item.price)}</span>
                </div>
                {item.badge && <span className="menu-badge">{item.badge}</span>}
              </li>
            ))}
          </ul>

          {active.footnote && <p className="menu-footnote">{active.footnote}</p>}
        </div>

        <div className="menu-after">
          <p>Please tell us about any allergies.</p>
          <p className="menu-small">A 3% service charge is optional. GST is extra as applicable.</p>
          {pages.length > 0 && (
            <button className="menu-original-btn" aria-expanded={showOriginal} onClick={() => setShowOriginal(!showOriginal)}>
              {showOriginal ? "Hide Original Menu" : "View Original Menu"}
            </button>
          )}
        </div>

        {showOriginal && originals}
      </div>
    </section>
  );
}