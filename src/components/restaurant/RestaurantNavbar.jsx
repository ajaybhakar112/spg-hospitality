import { useState } from "react";
import { Link } from "react-router-dom";

export default function RestaurantNavbar({ brand, onReserve, showLive }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        {brand.logo ? <img src={brand.logo} alt={brand.name} height="60" /> : brand.name}
      </a>
      <button className="menu-toggle" onClick={() => setOpen(!open)}
        aria-expanded={open} aria-label="Toggle menu">☰</button>
      <nav className={open ? "nav open" : "nav"}>
        <Link to="/">SPG Home</Link>
        <a href="#home" onClick={close}>Home</a>
        <a href="#signature" onClick={close}>Signature Dishes</a>
        {showLive && <a href="#live" onClick={close}>Live Singing</a>}
        <a href="#ambience" onClick={close}>Ambience</a>
        <a href="#menu" onClick={close}>Menu</a>
        <button className="btn btn-gold" onClick={() => { close(); onReserve(); }}>
          Reserve Table
        </button>
      </nav>
    </header>
  );
}