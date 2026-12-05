import { SocialLink } from "./Shared";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="logo">SPG<small>HOSPITALITY</small></div>
      <h3>Connect with Us</h3>
      <div className="row">
        <SocialLink type="linkedin" label="LinkedIn" />
        <SocialLink type="instagram" label="Instagram" />
        <SocialLink type="facebook" label="Facebook" />
        <SocialLink type="whatsapp" label="WhatsApp" />
      </div>
      <p>© {new Date().getFullYear()} SPG Hospitality. All Rights Reserved.</p>
    </footer>
  );
}