import { FaInstagram, FaFacebookF, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { social } from "../../data/socialLinks";

const icons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  linkedin: FaLinkedinIn,
  whatsapp: FaWhatsapp,
};

export function Media({ src, label, className = "" }) {
  return src ? (
    <img className={`media ${className}`} src={src} alt={label} />
  ) : (
    <div className={`media placeholder ${className}`}>{label}</div>
  );
}

export function SocialLink({ type, label, className = "btn btn-outline" }) {
  const value = social[type];
  const Icon = icons[type];
  const content = (
    <>
      <Icon aria-hidden="true" />
      <span>{label}</span>
    </>
  );

  if (!value) {
    return (
      <span className={`${className} social disabled`} title="Link not added yet">
        {content}
      </span>
    );
  }

  const href = type === "whatsapp" ? `https://wa.me/${value}` : value;

  return (
    <a className={`${className} social`} href={href} target="_blank" rel="noreferrer">
      {content}
    </a>
  );
}