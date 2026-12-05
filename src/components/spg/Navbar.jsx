import { useState } from "react";
import { SocialLink } from "./Shared";

const links = [
  ["Home", "home"],
  ["Our Brands", "brands"],
  ["About Us", "about"],
  ["Founder", "founder"],
  ["Offers", "offers"],
  ["Contact Us", "contact"],
];

export default function Navbar({ onReserve }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="navbar">
      <a href="#home" className="logo">SPG<small>HOSPITALITY</small></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">&#9776;</button>
      <nav className={open ? "nav open" : "nav"}>
        {links.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <SocialLink type="instagram" label="Instagram" />
        <button className="btn btn-gold" onClick={() => { setOpen(false); onReserve(); }}>
          Reserve Table
        </button>
      </nav>
    </header>
  );
}