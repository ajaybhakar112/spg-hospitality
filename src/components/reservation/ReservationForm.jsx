import { useState } from "react";
import { brands } from "../../data/restaurantBranches";
import { social } from "../../data/socialLinks";
import { reservationLink } from "../../utils/whatsapp";

// every branch of every brand, whether or not its page is live yet
const choices = brands.flatMap((b) =>
  b.branches.map((br) => ({
    key: `${b.id}/${br.id}`,
    brand: b.name,
    branch: br.name,
    whatsapp: br.whatsapp,
  }))
);

export default function ReservationForm({ brandId, branchId }) {
  const [status, setStatus] = useState("");
  const today = new Date().toLocaleDateString("en-CA");

  const submit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    const choice = choices.find((c) => c.key === data.choice);

    // use the branch's own number if it has one, otherwise the main number
    const number = choice?.whatsapp ?? social.whatsapp;

    if (!number) {
      setStatus("The WhatsApp number has not been added yet.");
      return;
    }
    window.open(
      reservationLink(number, { ...data, ...choice }),
      "_blank",
      "noopener,noreferrer"
    );
    setStatus("Review and send the message in WhatsApp. Your table is confirmed only after the restaurant replies.");
  };

  return (
    <form className="form" onSubmit={submit}>
      <label>Name
        <input name="name" required pattern=".*\S.*" autoComplete="name" />
      </label>
      <label>Phone Number
        <input name="phone" type="tel" required pattern="\+?[0-9 ]{10,15}"
          title="Enter 10 to 15 digits" autoComplete="tel" />
      </label>
      <label>Restaurant and Branch
        <select name="choice" defaultValue={`${brandId}/${branchId}`}>
          {brands.map((b) => (
            <optgroup key={b.id} label={b.name}>
              {b.branches.map((br) => (
                <option key={br.id} value={`${b.id}/${br.id}`}>
                  {b.name} - {br.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </label>
      <label>Date
        <input name="date" type="date" min={today} required />
      </label>
      <label>Time
        <input name="time" type="time" required />
      </label>
      <label>Guests
        <input name="guests" type="number" min="1" max="30" required />
      </label>
      <label>Occasion (optional)
        <input name="occasion" />
      </label>
      <button className="btn btn-gold" type="submit">Send on WhatsApp</button>
      <p role="status">{status}</p>
    </form>
  );
}