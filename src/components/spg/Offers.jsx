import { brands } from "../../data/restaurantBranches";
import { contact } from "../../data/socialLinks";
import { SocialLink } from "./Shared";

export default function OffersContact() {
  return (
    <>
      <section id="offers" className="section center">
        <h2>Offers</h2>
        <p>Follow us on Instagram for quick updates on our offers.</p>
        <SocialLink type="instagram" label="Follow on Instagram" className="btn btn-gold" />
      </section>

      <section id="contact" className="section">
        <h2>Contact Us</h2>
        <p>Phone: {contact.phone ?? "[To be provided]"}</p>
        <p>Email: {contact.email ?? "[To be provided]"}</p>
        <div className="grid grid-2">
          {brands.map((b) => (
            <article key={b.id} className="card">
              <h3>{b.name}</h3>
              {b.branches.map((br) => (
                <p key={br.id}>{br.name}: {br.phone ?? "[Phone to be provided]"}</p>
              ))}
            </article>
          ))}
        </div>
        <div className="row">
          <SocialLink type="whatsapp" label="WhatsApp Us" className="btn btn-gold" />
          <SocialLink type="instagram" label="Instagram" />
        </div>
      </section>
    </>
  );
}